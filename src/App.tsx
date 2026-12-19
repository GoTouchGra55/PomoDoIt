import Nav from "./Components/Nav";
import Dusk from "./Assets/Dusk.jpg";
import Main from "./Components/Main";

export default function App() {
  return (
    <div
      className="bg-cover bg-center bg-no-repeat h-screen text-white/90
      text-center"
      style={{ backgroundImage: `url(${Dusk})` }}
    >
      <Nav />
      <Main />
    </div>
  );
}
