import Settings from "../../interfaces/settings";
import { IndexDB } from "../database/indexDB";

const SETTINGS_KEY = "settings";

export class SettingsService {
  private database = new IndexDB("settings");

  async getSettings(): Promise<Partial<Settings> | undefined> {
    return await this.database.get<Partial<Settings>>(SETTINGS_KEY);
  }

  async saveSettings(settings: Partial<Settings>): Promise<void> {
    await this.database.put(settings, SETTINGS_KEY);
  }

  async getBackground(): Promise<Blob | undefined> {
    const settings = await this.getSettings();
    return settings?.background;
  }

  async setBackground(background: Blob): Promise<void> {
    if (!background.type.startsWith("image/")) {
      throw new Error("background must be an image blob");
    }

    const current = await this.getSettings();
    await this.saveSettings({ ...current, background });
  }

  async getUsername(): Promise<string | undefined> {
    const settings = await this.getSettings();
    return settings?.username;
  }

  async setUsername(username: string): Promise<void> {
    const trimmed = username.trim();

    if (!trimmed) {
      throw new Error("username cannot be empty");
    }

    const current = await this.getSettings();
    await this.saveSettings({ ...current, username: trimmed });
  }
}

const settingsService = new SettingsService();

export default settingsService;
