import { create } from "zustand";

type ToastState = {
  message: string | null;
  undo?: () => void;
  show: (message: string, undo?: () => void) => void;
  dismiss: () => void;
};

export const useToast = create<ToastState>((set) => ({
  message: null,
  undo: undefined,
  show: (message, undo) => set({ message, undo }),
  dismiss: () => set({ message: null, undo: undefined }),
}));
