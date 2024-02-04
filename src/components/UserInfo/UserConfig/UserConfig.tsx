import SettingsSVG from "../../../utils/SVG/SettingsSVG";
import UserSVG from "../../../utils/SVG/UserSVG";
import styles from "./UserConfig.module.css"

export default function UserConfig() {
  return (
    <div className={styles.container}>
      <SettingsSVG className={styles.settings}></SettingsSVG>
      <UserSVG className={styles.user}></UserSVG>
    </div>
  );
}
