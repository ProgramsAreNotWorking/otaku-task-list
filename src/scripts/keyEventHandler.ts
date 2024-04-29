import { useEffect } from "react";

export default function KeyEventHandler(shortCut: (e:KeyboardEvent) => boolean, callback:()=>void){
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
          if(shortCut(e)){
            callback();
          }
        }
    
        const preventHandler = (e:KeyboardEvent) => {
            if(shortCut(e)){
              e.preventDefault();
            }
        }
    
        window.addEventListener("keyup", handler);
        window.addEventListener("keydown", preventHandler)
    
        return () => {
          window.removeEventListener("keyup", handler);
          window.removeEventListener("keydown", preventHandler);
        }
    
      }, [])
}