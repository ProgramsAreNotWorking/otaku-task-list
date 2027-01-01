import type { ReactNode } from "react";
import ModalEntry from "../../interfaces/modal";

export class ModalService {
  private entry: ModalEntry | null = null;
  private listeners = new Set<() => void>();
  private sequence = 0;

  open = (content: ReactNode): void => {
    this.entry = { id: ++this.sequence, content };
    this.notify();
  };

  close = (): void => {
    if (this.entry === null) return;

    this.entry = null;
    this.notify();
  };

  getSnapshot = (): ModalEntry | null => this.entry;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  private notify() {
    this.listeners.forEach((listener) => listener());
  }
}

const modalService = new ModalService();

export default modalService;
