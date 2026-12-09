import "./configuracoes.css";

export default function Configuracoes({ tema, mudarTema }) {
  return (
    <section id="configuracoes" aria-labelledby="titulo-configuracoes">
      <h2 id="titulo-configuracoes">Configurações</h2>

      <fieldset>
        <legend>Tema do site</legend>

        <label>
          <input type="radio" name="tema" value="claro" checked={tema === "claro"} onChange={() => mudarTema("claro")} /> Claro
        </label>

        <label>
          <input type="radio" name="tema" value="escuro" checked={tema === "escuro"} onChange={() => mudarTema("escuro")} />{" "}
          Escuro
        </label>
      </fieldset>
    </section>
  );
}
