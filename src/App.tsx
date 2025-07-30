
import TopBar from "./components/TopBar";
import "./App.css";
import Post from "./components/Post";

function App() {
  return (
    <>
      <TopBar></TopBar>
      <main className="flex flex-col items-center gap-2 p-2">
        <Post></Post>
        <Post></Post>
        <Post></Post>
      </main>
    </>
  );
}

export default App;
