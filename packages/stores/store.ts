import { create } from 'zustand';

export interface BearStore {
  bears: number;
  increasePopulation: () => void;
  decreasePopulation: () => void;
}

export const useBearStore = create<BearStore>((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  decreasePopulation: () =>
    set((state) => ({
      bears: state.bears - 1,
    })),
}));

export default useBearStore;
