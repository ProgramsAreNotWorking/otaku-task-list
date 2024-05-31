import styles from "./modal.module.css";
import {useState} from 'react';

export default function Modal(props:modalProps) {
    return(
      <div className={styles.modal}>{/*modal backgound*/}
        <div className={styles.background} onClick={props.closeModal}></div>
        <div className={`${styles.container} ${props?.className}` }>{/*box where will being elements*/}
          {props?.children}
        </div>
      </div>
    )
}

interface modalProps{
    children?:JSX.Element
    className?:string
    closeModal?:()=>void
}

Modal.defaultProps = {

}
