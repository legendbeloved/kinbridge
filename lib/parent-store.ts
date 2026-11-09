import { create } from "zustand";
import { persist } from "zustand/middleware";

type ParentStore = {
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;
};

export const useParentStore = create<ParentStore>()(
  persist(
    (set) => ({
      selectedChildId: "s1",
      setSelectedChildId: (id) => set({ selectedChildId: id }),
    }),
    { name: "kinbridge-parent-child" }
  )
);
