import type { ReactElement, ReactNode } from "react";

export default interface ModalEntry {
  id: number;
  content: ReactNode;
}

export interface ModalService {
  open(content: ReactNode): void;
  close(): void;
  getSnapshot(): ModalEntry | null;
  subscribe(listener: () => void): () => void;
}

export interface ModalHost {
  (): ReactElement | null;
}
