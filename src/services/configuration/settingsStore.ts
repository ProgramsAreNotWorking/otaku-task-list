import Settings from "../../interfaces/settings";
import settingsService from "./settings";

class SettingsStore {
  private settings: Partial<Settings> = {};
  private listeners = new Set<() => void>();
  private loading: Promise<void> | null = null;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): Partial<Settings> => this.settings;

  load = async (): Promise<void> => {
    if (this.loading === null) {
      this.loading = this.refresh().catch((error) => {
        this.loading = null;
        throw error;
      });
    }

    await this.loading;
  };

  update = async (changes: Partial<Settings>): Promise<void> => {
    const current = await settingsService.getSettings();

    await settingsService.saveSettings({ ...current, ...changes });
    await this.refresh();
  };

  private async refresh(): Promise<void> {
    this.settings = (await settingsService.getSettings()) ?? {};
    this.notify();
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }
}

const settingsStore = new SettingsStore();

export default settingsStore;
