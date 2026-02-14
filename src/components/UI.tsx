import { useStore } from "../store";

export const UI = () => {
    const ammo = useStore((state) => state.ammo);

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            {/* Crosshair */}
            <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-transparent border-2 border-white rounded-full transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>

            {/* Ammo */}
            <div className="absolute bottom-10 right-10 text-white text-4xl font-bold font-mono">
                AMMO: {ammo}
            </div>

            {/* Controls Hint */}
            <div className="absolute top-10 left-10 text-white font-mono bg-black/50 p-4 rounded">
                <p>WASD to Move</p>
                <p>SPACE to Jump</p>
                <p>Click to Shoot</p>
            </div>
        </div>
    );
};
