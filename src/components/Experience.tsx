import { Physics } from "@react-three/rapier";
import { Environment, PointerLockControls } from "@react-three/drei";
import { Player } from "./Player";
import { Weapon } from "./Weapon";
import { Level } from "./Level";

export const Experience = () => {
    return (
        <>
            <Environment preset="sunset" />
            <ambientLight intensity={0.3} />
            <PointerLockControls />
            <Physics debug>
                <Player />
                <Weapon />
                <Level />
            </Physics>
        </>
    );
};
