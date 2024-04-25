import styles from "./modal.module.css";

export default function Modal(props:modalProps) {
    return(
        <div className={styles.modal}>
            <div className={`${styles.container} ${props?.className}` }>
                {props?.children}
            </div>
        </div>
    )
}

interface modalProps{
    children?:JSX.Element
    className?:string
}