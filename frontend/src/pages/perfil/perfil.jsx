import "./perfil.css";
import { useEffect, useState } from "react";
import logout from "../../assets/logout.png";

export default function Perfil() {
  const [mensagemaAtualizacao, setMensagemAtualizacao] = useState("");
  const [mensagemaAtualizacaoSenha, setMensagemAtualizacaoSenha] = useState("");
  const [salvandoSenha, setSalvandoSenha] = useState(false);

  function logout(evento) {
    evento.preventDefault();
    sessionStorage.removeItem("token");
    window.location.href = "/login";
  }

  const token = sessionStorage.getItem("token");
  async function putSenha(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(formulario));

    try {
      const resposta = await fetch(`/usuarios/senha`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dados),
      });
      if (!resposta.ok) {
        const erro = await resposta.json();
        setMensagemAtualizacaoSenha(
          erro.message || "Não foi possível atualizar.",
        );
        return;
      }

      formulario.reset();
      window.location.href = "http://localhost:5173/perfil";
      setMensagemAtualizacaoSenha("Usuário atualizado com sucesso!");
    } catch {
      setMensagemAtualizacaoSenha("Não foi possível conectar à API.");
    }
  }

  async function putUsuario(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(formulario));

    try {
      const resposta = await fetch(`/usuarios/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dados),
      });

      if (!resposta.ok) {
        const erro = await resposta.json();
        setMensagemAtualizacao(erro.message || "Não foi possível atualizar.");
        return;
      }

      formulario.reset();
      window.location.href = "http://localhost:5173/perfil";
      setMensagemAtualizacao("Senha atualizada com sucesso!");
    } catch {
      setMensagemAtualizacao("Não foi possível conectar à API.");
    }
  }

  const [usuario, setUsuario] = useState(null);
  useEffect(() => {
    async function getUsuario() {
      try {
        const resposta = await fetch(`/usuarios/`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!resposta.ok) {
          const erro = await resposta.json();
          setMensagemAtualizacao(erro.message || "Não foi possível carregar.");
          return;
        }

        const dados = await resposta.json();
        setUsuario(dados.usuarioId);
      } catch {
        setMensagemAtualizacao("Não foi possível conectar à API.");
      }
    }

    getUsuario();
  }, [token]);
  return (
    <section id="perfil" aria-labelledby="titulo-perfil">
      <h2 id="titulo-perfil">Perfil</h2>

      <dl className="resumo-perfil" aria-label="Informações do usuário">
        <div className="resumo-perfil-nome">
          <dt>Nome</dt>
          <dd>{usuario?.nome ?? "—"}</dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>{usuario?.email ?? "—"}</dd>
        </div>
        <div>
          <dt>CPF</dt>
          <dd>{usuario?.cpf ?? "—"}</dd>
        </div>
      </dl>

      <details>
        <summary>Dados pessoais</summary>
        <form onSubmit={putUsuario}>
          <label htmlFor="perfil-nome">Nome</label>
          <input
            id="perfil-nome"
            name="nome"
            type="text"
            value={usuario?.nome ?? ""}
            onChange={(e) =>
              setUsuario((prevUsuario) => ({
                ...prevUsuario,
                nome: e.target.value,
              }))
            }
            autoComplete="name"
            required
          />
          <label htmlFor="perfil-email">E-mail</label>
          <input
            id="perfil-email"
            name="email"
            type="email"
            value={usuario?.email ?? ""}
            onChange={(e) =>
              setUsuario((prevUsuario) => ({
                ...prevUsuario,
                email: e.target.value,
              }))
            }
            autoComplete="email"
            required
          />

          <button type="submit">Salvar dados</button>

          <p>{mensagemaAtualizacao}</p>
        </form>
      </details>

      <details>
        <summary>Alterar senha</summary>

        <form onSubmit={putSenha}>
          <label htmlFor="senha-atual">Senha atual</label>
          <input
            id="senha-atual"
            name="senhaAtual"
            type="password"
            autoComplete="current-password"
            required
          />

          <label htmlFor="senha-nova">Nova senha</label>
          <input
            id="senha-nova"
            name="novaSenha"
            type="password"
            autoComplete="new-password"
            required
          />

          <label htmlFor="senha-confirmacao">Confirmar nova senha</label>
          <input
            id="senha-confirmacao"
            name="confirmacaoSenha"
            type="password"
            autoComplete="new-password"
            required
          />

          <button type="submit" disabled={salvandoSenha}>
            Salvar nova senha
          </button>
          <p role="status">{mensagemaAtualizacaoSenha}</p>
        </form>
      </details>
      <form onSubmit={logout}>
        <button type="submit">➜]</button>
      </form>
    </section>
  );
}
