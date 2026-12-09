import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./pages/asuario/App.jsx";
import Login from "./pages/autenticacao/login.jsx";
import Painel from "./pages/painel/painel.jsx";
import Menu from "./pages/menu/menu.jsx";
import Perfil from "./pages/perfil/perfil.jsx";
import Configuracoes from "./pages/configuracoes/configuracoes.jsx";

const paginasPainel = {
  "/menu": { titulo: "Movimentações", Componente: Menu },
  "/perfil": { titulo: "Perfil", Componente: Perfil },
  "/configuracoes": { titulo: "Configurações", Componente: Configuracoes },
};

const caminho = window.location.pathname.replace(/\/$/, "") || "/";
const abaAnterior =
  caminho === "/menu" &&
  ["/perfil", "/configuracoes"].includes("/" + window.location.hash.slice(1));

if (caminho === "/") {
  window.location.replace("/cadastro");
} else if (
  Object.hasOwn(paginasPainel, caminho) &&
  !sessionStorage.getItem("token")
) {
  window.location.replace("/login");
} else if (abaAnterior) {
  window.location.replace("/" + window.location.hash.slice(1));
} else {
  //componente na URL
  let pagina = <p>Página não encontrada.</p>;

  if (caminho === "/cadastro" || caminho === "/cadastro/") {
    pagina = <App />;
  } else if (caminho === "/login" || caminho === "/login/") {
    pagina = <Login />;
  } else if (Object.hasOwn(paginasPainel, caminho)) {
    pagina = <Painel caminho={caminho} paginas={paginasPainel} />;
  }

  createRoot(document.getElementById("root")).render(
    <StrictMode>{pagina}</StrictMode>,
  );
}
