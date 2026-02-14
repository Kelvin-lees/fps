import { useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { RigidBody, RapierRigidBody, CapsuleCollider } from "@react-three/rapier";
import { Vector3 } from "three";
import { useKeyboardControls } from "@react-three/drei";

export const Player = () => {
    const body = useRef<RapierRigidBody>(null);
    const { camera } = useThree();
    const [, getKeys] = useKeyboardControls();

    // Movement parameters
    const speed = 5;
    const jumpForce = 5;

    useFrame((state, delta) => {
        if (!body.current) return;

        // Movement Logic
        const { forward, backward, left, right, jump } = getKeys();

        // Get camera direction (ignoring Y)
        const frontVector = new Vector3(0, 0, (backward ? 1 : 0) - (forward ? 1 : 0));
        const sideVector = new Vector3((left ? 1 : 0) - (right ? 1 : 0), 0, 0);

        // Combine vectors relative to camera direction
        const direction = new Vector3()
            .subVectors(frontVector, sideVector)
            .normalize()
            .multiplyScalar(speed)
            .applyEuler(camera.rotation);

        // Apply velocity
        const vel = body.current.linvel();
        body.current.setLinvel({ x: direction.x, y: vel.y, z: direction.z }, true);

        // Jump
        if (jump && Math.abs(vel.y) < 0.1) {
            body.current.setLinvel({ x: vel.x, y: jumpForce, z: vel.z }, true);
        }

        // Camera follow player
        const bodyPos = body.current.translation();

        // Smooth camera movement or direct attach? 
        // For FPS, usually direct attach to head position is best.
        camera.position.set(bodyPos.x, bodyPos.y + 1.5, bodyPos.z);
    });

    return (
        <RigidBody
            ref={body}
            colliders={false}
            restitution={0}
            friction={1}
            linearDamping={0.5}
            lockRotations
            position={[0, 5, 0]}
        >
            <CapsuleCollider args={[0.75, 0.5]} />
            <group>
                {/* Visual for debugging (optional, can hide later) */}
                <mesh castShadow>
                    <capsuleGeometry args={[0.5, 1.5, 4, 8]} />
                    <meshStandardMaterial color="mediumpurple" opacity={0.5} transparent />
                </mesh>
            </group>
        </RigidBody>
    );
};
