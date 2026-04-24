import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { useGLTF, useAnimations, Text } from "@react-three/drei";
import * as THREE from "three";

/* ================= PLAYER ================= */

function Player({ model, onReachPoint, pause, actionState }) {
  const group = useRef();
  const trophyRef = useRef();

  const { scene, animations } = useGLTF(model);
  const { actions, names, mixer } = useAnimations(animations, group);

  const distanceRef = useRef(0);
  const triggeredRef = useRef(false);
  const currentAction = useRef("Idle");

  const [keys, setKeys] = useState({});

  useEffect(() => {
    const down = (e) =>
      setKeys((p) => ({ ...p, [e.key.toLowerCase()]: true }));
    const up = (e) =>
      setKeys((p) => ({ ...p, [e.key.toLowerCase()]: false }));

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  /* 🔧 MODEL FIX */
  useEffect(() => {
    if (!scene) return;

    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    box.getCenter(center);
    box.getSize(size);

    scene.position.set(-center.x, 0, -center.z);
    scene.scale.setScalar(1.7 / size.y);

    const newBox = new THREE.Box3().setFromObject(scene);
    scene.position.y -= newBox.min.y;
  }, [scene]);

  const play = (name) => {
    if (!actions || !names.length) return;

    const clip =
      names.find((n) => n.toLowerCase().includes(name)) ||
      names[0];

    if (currentAction.current !== clip) {
      actions[currentAction.current]?.fadeOut(0.2);
      actions[clip]?.reset().fadeIn(0.2).play();
      currentAction.current = clip;
    }
  };

  useFrame((state, delta) => {
    if (!group.current) return;

    const player = group.current;

    /* 🏆 WIN MODE */
    if (actionState === "win") {
      player.position.y = Math.sin(Date.now() * 0.005) * 0.5;
      player.rotation.y += 0.03;

      if (trophyRef.current) {
        trophyRef.current.position.y =
          1.2 + Math.sin(Date.now() * 0.008) * 0.3;
        trophyRef.current.rotation.y += 0.08;
      }

      state.camera.position.lerp(
        new THREE.Vector3(player.position.x, 3, player.position.z + 5),
        0.1
      );

      state.camera.lookAt(player.position);
      return;
    }

    let direction = new THREE.Vector3();

    const forward = keys["arrowup"] || keys["w"];
    const back = keys["arrowdown"] || keys["s"];
    const left = keys["arrowleft"] || keys["a"];
    const right = keys["arrowright"] || keys["d"];
    const run = keys["shift"];

    if (forward) direction.z -= 1;
    if (back) direction.z += 1;
    if (left) direction.x -= 1;
    if (right) direction.x += 1;

    let action = "idle";

    if (direction.length() > 0) {
      direction.normalize();
      const speed = run ? 5 : 2;

      if (!pause) {
        player.position.x += direction.x * speed * delta;
        player.position.z += direction.z * speed * delta;
        distanceRef.current += speed * delta;
      }

      action = run ? "run" : "walk";

      const angle = Math.atan2(direction.x, direction.z);
      player.rotation.y += (angle - player.rotation.y) * 0.1;
    }

    play(action);
    mixer.update(delta);

    if (distanceRef.current > 5 && !triggeredRef.current) {
      triggeredRef.current = true;
      onReachPoint && onReachPoint();
    }

    const pos = player.position;
    const camTarget = new THREE.Vector3(pos.x, 3, pos.z + 7);

    state.camera.position.lerp(camTarget, 0.08);
    state.camera.lookAt(pos.x, 1.2, pos.z);
  });

  useEffect(() => {
    distanceRef.current = 0;
    triggeredRef.current = false;
  }, [pause]);

  return (
    <group ref={group}>
      {scene && <primitive object={scene} />}

      {/* 🏆 REAL TROPHY */}
      {actionState === "win" && (
        <group ref={trophyRef} position={[0.4, 1.2, 0]}>

          {/* CUP */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.3, 0.4, 0.4, 32]} />
            <meshStandardMaterial color="gold" />
          </mesh>

          {/* STEM */}
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.4, 32]} />
            <meshStandardMaterial color="gold" />
          </mesh>

          {/* BASE */}
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[0.5, 0.2, 0.5]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>

          {/* HANDLES */}
          <mesh position={[-0.35, 0.5, 0]}>
            <torusGeometry args={[0.15, 0.04, 16, 100]} />
            <meshStandardMaterial color="gold" />
          </mesh>

          <mesh position={[0.35, 0.5, 0]}>
            <torusGeometry args={[0.15, 0.04, 16, 100]} />
            <meshStandardMaterial color="gold" />
          </mesh>

          {/* 🏁 WIN TEXT */}
          <Text
            position={[0, 1.2, 0]}
            fontSize={0.3}
            color="yellow"
            anchorX="center"
            anchorY="middle"
          >
            WIN 🎉
          </Text>

        </group>
      )}
    </group>
  );
}

/* ================= ROADS SAME ================= */

function Roads({ pause, direction, step }) {
  const colors = ["#1f2937", "#1e3a8a", "#065f46", "#7c2d12"];
  const baseColor = colors[step % colors.length];

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 200]} />
        <meshStandardMaterial color={baseColor} />
      </mesh>

      {pause && (
        <>
          <mesh position={[-6, 0, -15]} rotation={[-Math.PI / 2, 0.5, 0]}>
            <planeGeometry args={[6, 100]} />
            <meshStandardMaterial
              color={direction === "yes" ? "#22c55e" : "#9ca3af"}
            />
          </mesh>

          <mesh position={[6, 0, -15]} rotation={[-Math.PI / 2, -0.5, 0]}>
            <planeGeometry args={[6, 100]} />
            <meshStandardMaterial
              color={direction === "no" ? "#ef4444" : "#9ca3af"}
            />
          </mesh>

          <mesh position={[-3, 1, -10]}>
            <boxGeometry args={[0.5, 2, 0.5]} />
            <meshStandardMaterial color="green" />
          </mesh>

          <mesh position={[3, 1, -10]}>
            <boxGeometry args={[0.5, 2, 0.5]} />
            <meshStandardMaterial color="red" />
          </mesh>
        </>
      )}
    </>
  );
}

/* ================= MAIN ================= */

function Scene3D({
  selectedChar,
  onReachPoint,
  pause,
  direction,
  actionState
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!pause && direction) {
      setStep((prev) => prev + 1);
    }
  }, [direction, pause]);

  return (
    <div className="w-full h-[70vh] bg-black">
      <Canvas camera={{ position: [0, 3, 8], fov: 55 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        <Suspense fallback={null}>
          {selectedChar && (
            <Player
              model={selectedChar.model}
              pause={pause}
              onReachPoint={onReachPoint}
              actionState={actionState}
            />
          )}
        </Suspense>

        <Roads pause={pause} direction={direction} step={step} />
      </Canvas>
    </div>
  );
}

export default Scene3D;