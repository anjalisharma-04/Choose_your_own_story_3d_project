import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

function Player({ model, keysPressed }) {
  const group = useRef();
  const { camera } = useThree();

  const { scene, animations } = useGLTF(model);
  const { actions, names, mixer } = useAnimations(animations, group);

  const currentAction = useRef("Idle");

  const walkDirection = new THREE.Vector3();
  const rotateAngle = new THREE.Vector3(0, 1, 0);
  const rotateQuaternion = new THREE.Quaternion();

  const runVelocity = 5;
  const walkVelocity = 2;

  // 🔧 MODEL FIX
  useEffect(() => {
    if (!scene) return;

    const box = new THREE.Box3().setFromObject(scene);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    box.getCenter(center);
    box.getSize(size);

    scene.position.set(-center.x, 0, -center.z);

    const scale = 1.7 / size.y;
    scene.scale.setScalar(scale);

    const newBox = new THREE.Box3().setFromObject(scene);
    scene.position.y -= newBox.min.y;

  }, [scene]);

  // 🎬 PLAY ANIMATION
  const play = (name) => {
    if (!actions) return;

    Object.values(actions).forEach(a => a.stop());

    const clip = names.find(n => n.toLowerCase().includes(name)) ||
    names[0];

    actions[clip]?.reset().fadeIn(0.2).play();

    // if (currentAction.current !== name) {
    //   const current = actions[currentAction.current];
    //   const next = actions[name];

    //   current?.fadeOut(0.2);
    //   next?.reset().fadeIn(0.2).play();

    //   currentAction.current = name;
    }
  };

  useFrame((_, delta) => {
    if (!group.current) return;

    const directionPressed =
      keysPressed["w"] ||
      keysPressed["a"] ||
      keysPressed["s"] ||
      keysPressed["d"] ||
      keysPressed["ArrowUp"] ||
      keysPressed["ArrowDown"] ||
      keysPressed["ArrowLeft"] ||
      keysPressed["ArrowRight"];

    let action = "Idle";

    if (directionPressed && keysPressed["Shift"]) {
      action = "Run";
    } else if (directionPressed) {
      action = "Walk";
    }

    play(action);

    mixer.update(delta);

    if (action === "Run" || action === "Walk") {
      const angleYCameraDirection = Math.atan2(
        camera.position.x - group.current.position.x,
        camera.position.z - group.current.position.z
      );

      let directionOffset = 0;

      if (keysPressed["w"]) {
        if (keysPressed["a"]) directionOffset = Math.PI / 4;
        else if (keysPressed["d"]) directionOffset = -Math.PI / 4;
      } else if (keysPressed["s"]) {
        if (keysPressed["a"]) directionOffset = Math.PI / 4 + Math.PI / 2;
        else if (keysPressed["d"]) directionOffset = -Math.PI / 4 - Math.PI / 2;
        else directionOffset = Math.PI;
      } else if (keysPressed["a"]) {
        directionOffset = Math.PI / 2;
      } else if (keysPressed["d"]) {
        directionOffset = -Math.PI / 2;
      }

      rotateQuaternion.setFromAxisAngle(
        rotateAngle,
        angleYCameraDirection + directionOffset
      );

      group.current.quaternion.rotateTowards(rotateQuaternion, 0.2);

      camera.getWorldDirection(walkDirection);
      walkDirection.y = 0;
      walkDirection.normalize();
      walkDirection.applyAxisAngle(rotateAngle, directionOffset);

      const velocity = action === "Run" ? runVelocity : walkVelocity;

      const moveX = walkDirection.x * velocity * delta;
      const moveZ = walkDirection.z * velocity * delta;

      group.current.position.x += moveX;
      group.current.position.z += moveZ;

      camera.position.x += moveX;
      camera.position.z += moveZ;
    }
  });

  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  );
}

export default Player;