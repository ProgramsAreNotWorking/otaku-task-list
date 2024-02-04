import Greeter from "./Greeter/Greeter";
import UserConfig from "./UserConfig/UserConfig";
import  style  from "./userInfo.module.css";

export default function UserInfo() {
    return (
        <div className={style.container}>
            <Greeter></Greeter>
            <UserConfig></UserConfig>
        </div>
    );
}
