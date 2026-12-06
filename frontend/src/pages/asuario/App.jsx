import imagemCadastro from "../../assets/imagemCadastro.png";
import "./App.css";
import { useState } from "react";

function App() {
  const [mensagem, setMensagem] = useState("");

  async function cadastrar(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(formulario));

    async function executar() {
      try {
        const resposta = await fetch("/autenticacao", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dados),
        });

        if (!resposta.ok) {
          const erro = await resposta.json();
          setMensagem(erro.message || "Não foi possível cadastrar.");
          return;
        }

        formulario.reset();
        setMensagem("Conta criada! Você já pode fazer login.");

        await new Promise((resolve) => setTimeout(resolve, 1200));
        window.location.href = "/login";
      } catch {
        setMensagem("Não foi possível conectar à API.");
      }
    }
    executar();
  }
  return (
    <section id="center">
      <form id="cadastroBox" onSubmit={cadastrar}>
        <img className="imagemCadastro" src={imagemCadastro} alt="" />

        <div className="infos">
          <h3>Cadastro</h3>
        </div>

        <input name="nome" type="text" placeholder="Nome" required />
        <input
          name="cpf"
          type="text"
          placeholder="CPF"
          inputMode="numeric"
          pattern="[0-9]{11}"
          maxLength={11}
          title="Digite os 11 números do CPF"
          required
        />
        <input name="email" type="email" placeholder="Email" required />
        <input name="senha" type="password" placeholder="Senha" required />
        <input
          name="confirmacaoSenha"
          type="password"
          placeholder="Confirmar senha"
          required
        />

        <button type="submit" className="counter">
          Cadastrar
        </button>
        <p role="status">{mensagem}</p>
        <a href="/login">Já tenho uma conta</a>
      </form>
    </section>
  );
}

export default App;
