// App.jsx only decides which page to show.
// To add a new page later (e.g. /offers), install react-router-dom and add routes here.
import Home from "./pages/Home.jsx";

export default function App() {
  return <Home />;
}
