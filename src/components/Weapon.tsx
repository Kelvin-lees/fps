import { useRef, useState, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { Raycaster, Group, Vector2 } from "three";
import { useStore } from "../store";

export const Weapon = () => {
    const { camera, scene } = useThree();
    const weaponGroupRef = useRef<Group>(null);
    const { shoot } = useStore();
    const [isShooting, setIsShooting] = useState(false);
    const raycaster = useRef(new Raycaster());

    // Recoil animation state
    const recoilTime = useRef(0);

    useEffect(() => {
        if (weaponGroupRef.current) {
            camera.add(weaponGroupRef.current);
        }
        return () => {
            if (weaponGroupRef.current) {
                camera.remove(weaponGroupRef.current);
            }
        }
    }, [camera]);

    useEffect(() => {
        const handleMouseDown = (e: MouseEvent) => {
            if (e.button === 0) { // Left click
                fire();
            }
        };
        window.addEventListener("mousedown", handleMouseDown);
        return () => window.removeEventListener("mousedown", handleMouseDown);
    }, []);

    const fire = () => {
        const currentAmmo = useStore.getState().ammo; // Access transient state
        if (currentAmmo <= 0) return;

        shoot();
        setIsShooting(true);
        recoilTime.current = Date.now();

        // Raycasting
        raycaster.current.setFromCamera(new Vector2(0, 0), camera);
        const intersects = raycaster.current.intersectObjects(scene.children, true);

        // Filter out player and weapon itself (if inside camera, it might be hit?)
        // Raycaster from camera center usually misses near objects if near plane is handled/ignored?
        // Actually, we should filter helper objects and ourselves.

        const hit = intersects.find(i => i.object.type === 'Mesh' && i.distance > 1); // Simple distance filter?

        if (hit) {
            // Visual feedback temporary (flash color)
            // Check if object has material
            const mat = (hit.object as any).material;
            if (mat && mat.color) {
                const originalColor = mat.color.clone();
                mat.color.set("orange");
                setTimeout(() => {
                    mat.color.copy(originalColor);
                }, 100);
            }
        }

        setTimeout(() => setIsShooting(false), 100);
    };

    useFrame(() => {
        if (!weaponGroupRef.current) return;

        // Simple recoil animation
        const isRecoil = Date.now() - recoilTime.current < 100;
        const targetZ = isRecoil ? 0.2 : -0.5; // Base position Z is -0.5
        const targetRot = isRecoil ? 0.1 : 0;

        // Interpolate
        // Note: Since we are attached to camera, positions are local to camera
        // Default pos: [0.3, -0.3, -0.5]

        weaponGroupRef.current.position.z += (targetZ - weaponGroupRef.current.position.z) * 0.2;
        weaponGroupRef.current.rotation.x += (targetRot - weaponGroupRef.current.rotation.x) * 0.2;
    });

    return (
        <group ref={weaponGroupRef} position={[0.3, -0.3, -0.5]}>
            <mesh rotation={[0, Math.PI, 0]}>
                <boxGeometry args={[0.1, 0.1, 0.4]} />
                <meshStandardMaterial color="gray" />
            </mesh>

            {/* Muzzle Flash */}
            {isShooting && (
                <mesh position={[0, 0, -0.3]}>
                    <sphereGeometry args={[0.05]} />
                    <meshBasicMaterial color="yellow" />
                </mesh>
            )}
        </group>
    );
};
