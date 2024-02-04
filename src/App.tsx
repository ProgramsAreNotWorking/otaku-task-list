import React from "react";
import "./app.css";
import UserInfo from "./components/UserInfo/UserInfo";
import background from "./img/imagen1.jpg";

function App() {
  let image = new Image();
  image.src = background;
  

  return (
    <div className="App">
      <UserInfo></UserInfo>
      <img className="background_image" src={background}></img>
    </div>
  );
}

export default App;
