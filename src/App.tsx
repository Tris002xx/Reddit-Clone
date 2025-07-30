import TopBar from "./components/TopBar";
import "./App.css";
import Post from "./components/Post";
import SideBar from "./components/SideBar";

function App() {
  return (
    <>
      <TopBar></TopBar>
      <main className="flex gap-20">
        <SideBar></SideBar>

        <div className="flex flex-col items-center gap-2 p-2 flex-1">
          <Post></Post>
          <Post></Post>
          <Post></Post>
          <Post></Post>
        </div>
      </main>
    </>
  );
}

export default App;
