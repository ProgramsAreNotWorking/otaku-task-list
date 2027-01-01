import SettingsSVG from "../../utils/SVG/SettingsSVG";
import ConfForm from "./ConfForm";
import { ConfFormModel } from "./confForm.model";
import settingsService from "../../services/configuration/settings";
import modalService from "../../services/modal/modalService";

export default function SettingsButton() {
  const openSettings = async () => {
    const settings = await settingsService.getSettings();

    modalService.open(<ConfForm confFormModel={new ConfFormModel(settings)} />);
  };

  return (
    <button
      type="button"
      title="Settings"
      onClick={openSettings}
      style={{
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
      }}
    >
      <SettingsSVG className="" />
    </button>
  );
}
