import "./login.css";
import imagemLogin from "../../assets/imagemLogin.png";
import { useState } from "react";

export default function LoginPage() {
  const [mensagem, setMensagem] = useState("");
  async function login(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(formulario));
    async function executar() {
      try {
        const resposta = await fetch("/autenticacao/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dados),
        });
        if (!resposta.ok) {
          const erro = await resposta.json();
          setMensagem(erro.message || "Não foi possível logar.");
          return;
        }
        const { token } = await resposta.json();
        sessionStorage.setItem("token", token);
        formulario.reset();
        setMensagem("Login realizado com sucesso!");
        formulario.reset();
        setMensagem(
          "Bem-vindo! Você será redirecionado para a página inicial.",
        );

        await new Promise((resolve) => setTimeout(resolve, 500));
        window.location.href = "/menu";
      } catch {
        setMensagem("Não foi possível conectar à API.");
      }
    }
    executar();
  }
  return (
    <div id="center">
      <form id="loginBox" onSubmit={login}>
        <img className="imagemLogin" src={imagemLogin} alt="" />
        <div className="infos">
          <h3>Login</h3>
        </div>
        <input name="email" type="email" placeholder="Email" required />
        <input name="senha" type="password" placeholder="Senha" required />
        <button type="submit" className="bntLogar">
          Entrar
        </button>
        <p role="status">{mensagem}</p>
        <a href="/cadastro">Não tem uma conta? Cadastre-se</a>
      </form>
    </div>
  );
}
