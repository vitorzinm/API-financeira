import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./pages/asuario/App.jsx";
import Login from "./pages/autenticacao/login.jsx";
import Menu from "./pages/menu/menu.jsx";

const caminho = window.location.pathname;

if (caminho === "/") {
  window.location.replace("/cadastro");
} else {
  // Define qual componente vai aparecer com base na URL
  let pagina = <p>Página não encontrada.</p>;

  if (caminho === "/cadastro" || caminho === "/cadastro/") {
    pagina = <App />;
  } else if (caminho === "/login" || caminho === "/login/") {
    pagina = <Login />;
  } else if (caminho === "/menu" || caminho === "/menu/") {
    pagina = <Menu />;
  }

  createRoot(document.getElementById("root")).render(
    <StrictMode>{pagina}</StrictMode>,
  );
}
