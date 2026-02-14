import { RigidBody } from "@react-three/rapier";

export const Level = () => {
    return (
        <>
            <RigidBody type="fixed" friction={1}>
                <mesh position={[0, -1, 0]} receiveShadow>
                    <boxGeometry args={[50, 1, 50]} />
                    <meshStandardMaterial color="green" />
                </mesh>

                <mesh position={[0, 5, -25]} receiveShadow>
                    <boxGeometry args={[50, 10, 1]} />
                    <meshStandardMaterial color="brown" />
                </mesh>
                <mesh position={[0, 5, 25]} receiveShadow>
                    <boxGeometry args={[50, 10, 1]} />
                    <meshStandardMaterial color="brown" />
                </mesh>
                <mesh position={[-25, 5, 0]} receiveShadow>
                    <boxGeometry args={[1, 10, 50]} />
                    <meshStandardMaterial color="brown" />
                </mesh>
                <mesh position={[25, 5, 0]} receiveShadow>
                    <boxGeometry args={[1, 10, 50]} />
                    <meshStandardMaterial color="brown" />
                </mesh>
            </RigidBody>

            <RigidBody position={[0, 1, -5]} colliders="hull">
                <mesh castShadow>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshStandardMaterial color="red" />
                </mesh>
            </RigidBody>

            <RigidBody position={[5, 1, 5]} colliders="hull">
                <mesh castShadow>
                    <boxGeometry args={[2, 4, 2]} />
                    <meshStandardMaterial color="blue" />
                </mesh>
            </RigidBody>

            <RigidBody position={[-5, 0.5, 5]} colliders="hull">
                <mesh castShadow>
                    <boxGeometry args={[3, 1, 3]} />
                    <meshStandardMaterial color="yellow" />
                </mesh>
            </RigidBody>
        </>
    );
};
