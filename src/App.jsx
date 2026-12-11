// App.jsx only decides which page to show.
// To add a new page later (e.g. /offers), install react-router-dom and add routes here.
import Home from "./pages/Home.jsx";
import Admin from "./pages/Admin.jsx";
import { MenuProvider } from "./context/MenuContext.jsx";

export default function App() {
  if (window.location.pathname === "/admin") return <Admin />;
  return <MenuProvider><Home /></MenuProvider>;
}
