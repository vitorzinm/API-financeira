import { useState } from "react";
import "./painel.css";

export default function Painel({ caminho, paginas }) {
  const [tema, setTema] = useState(
    () => sessionStorage.getItem("tema") || "escuro",
  );
  const { Componente } = paginas[caminho];

  function mudarTema(opcao) {
    sessionStorage.setItem("tema", opcao);
    setTema(opcao);
  }

  return (
    <>
      <aside className="menu-lateral" data-tema={tema}>
        <nav aria-label="Menu principal">
          <ul>
            {Object.entries(paginas).map(([url, pagina]) => (
              <li key={url}>
                <a
                  href={url}
                  aria-current={url === caminho ? "page" : undefined}
                >
                  {pagina.titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <main className="conteudo-principal">
        <Componente tema={tema} mudarTema={mudarTema} />
      </main>
    </>
  );
}
