import { create } from "zustand";

interface GameState {
    ammo: number;
    health: number;
    score: number;
    isGameOver: boolean;
    shoot: () => void;
    reload: () => void;
    takeDamage: (amount: number) => void;
    addScore: (amount: number) => void;
    restart: () => void;
}

export const useStore = create<GameState>((set) => ({
    ammo: 30,
    health: 100,
    score: 0,
    isGameOver: false,
    shoot: () => set((state) => ({ ammo: Math.max(0, state.ammo - 1) })),
    reload: () => set({ ammo: 30 }),
    takeDamage: (amount) => set((state) => {
        const newHealth = Math.max(0, state.health - amount);
        return { health: newHealth, isGameOver: newHealth <= 0 };
    }),
    addScore: (amount) => set((state) => ({ score: state.score + amount })),
    restart: () => set({ ammo: 30, health: 100, score: 0, isGameOver: false }),
}));
