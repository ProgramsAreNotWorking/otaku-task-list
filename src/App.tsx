import React from "react";
import "./app.css";
import UserInfo from "./components/UserInfo/UserInfo";
import SearchBar from "./components/SearchNCreate/SearchBar/SearchBar";
import Background from "./components/Background/Background";

function App() {

  return (
    <div className="App">
      <UserInfo></UserInfo>
      <SearchBar />
      <Background></Background>
    </div>
  );
}

export default App;
