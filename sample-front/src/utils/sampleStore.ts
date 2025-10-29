import { create } from 'zustand';

interface SampleStore {
  text: string | null;
  setText: (t: string) => void;
  clearText: () => void;
}

export const sampleStore = create<SampleStore>((set) => ({
	text: null,
	setText: (t) => set({text: t}),
	clearText: () => set({text: null}),
}));