import Settings from "../../interfaces/settings";
import configurationForm, {
  ConfigurationFormValidation,
  ConfigurationFormValues,
} from "../../interfaces/confForm";
import settingsStore from "../../services/configuration/settingsStore";

export class ConfFormModel implements configurationForm {
  readonly initialValues: ConfigurationFormValues;

  constructor(settings?: Partial<Settings>) {
    this.initialValues = {
      username: settings?.username ?? "",
      background: null,
    };
  }

  validate(value: ConfigurationFormValues) {
    const errors: ConfigurationFormValidation = {
      username: "",
      background: "",
    };

    if (!value.username.trim()) {
      errors.username = "Name is required";
    }

    if (value.background && !value.background.type.startsWith("image/")) {
      errors.background = "Background must be an image";
    }

    if (errors.username || errors.background) return errors;

    return undefined;
  }

  async submit(value: ConfigurationFormValues): Promise<void> {
    await settingsStore.update({
      username: value.username.trim(),
      ...(value.background ? { background: value.background } : {}),
    });
  }
}
