export interface ConfigurationFormValues {
  username: string;
  background: File | null;
}

export interface ConfigurationFormValidation {
  username: string;
  background: string;
}

export default interface configurationForm {
  initialValues: ConfigurationFormValues;
  validate(
    value: ConfigurationFormValues
  ): ConfigurationFormValidation | undefined;
  submit(value: ConfigurationFormValues): Promise<void>;
}
