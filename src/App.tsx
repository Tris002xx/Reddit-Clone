// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import TopBar from "./components/TopBar";
import "./App.css";
import Post from "./components/Post";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <TopBar></TopBar>
      <main>
        <Post></Post>
      </main>
    </>
  );
}

export default App;
