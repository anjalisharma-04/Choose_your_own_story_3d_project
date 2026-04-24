import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

/* ================= PLAYER ================= */

function Player({ model, started, onReachPoint, pause }) {
  const group = useRef();
  const { scene } = useGLTF(model);

  const distanceRef = useRef(0);
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (!scene) return;

    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    box.getCenter(center);
    box.getSize(size);

    scene.position.set(-center.x, 0, -center.z);

    const scale = 1.6 / size.y;
    scene.scale.setScalar(scale);

    const newBox = new THREE.Box3().setFromObject(scene);
    scene.position.y -= newBox.min.y;

  }, [scene]);

  useFrame((state) => {
    if (!group.current) return;

    const player = group.current;

    if (started && !pause) {
      player.position.z -= 0.12;
      distanceRef.current += 0.12;
    }

    if (distanceRef.current > 14 && !triggeredRef.current) {
      triggeredRef.current = true;
      onReachPoint && onReachPoint();
    }

    const pos = player.position;

    const camPos = new THREE.Vector3(pos.x, 3.5, pos.z + 8);
    state.camera.position.lerp(camPos, 0.12);
    state.camera.lookAt(pos.x, 1.3, pos.z);
  });

  useEffect(() => {
    distanceRef.current = 0;
    triggeredRef.current = false;
  }, [pause]);

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}

/* ================= ROAD ================= */

function Road() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[10, 2000]} />
      <meshStandardMaterial color="#333" />
    </mesh>
  );
}

/* ================= MAIN COMPONENT ================= */

function Scene3D({ selectedChar, started, onReachPoint, pause }) {
  return (
    <div className="w-full h-[70vh] bg-black">
      <Canvas camera={{ position: [0, 3, 8], fov: 55 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        <Suspense fallback={null}>
          {selectedChar && (
            <Player
              model={selectedChar.model}
              started={started}
              pause={pause}
              onReachPoint={onReachPoint}
            />
          )}
        </Suspense>

        <Road />
      </Canvas>
    </div>
  );
}


export default Scene3D;