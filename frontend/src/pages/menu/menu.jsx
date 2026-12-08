import "./menu.css";
import { useEffect, useState } from "react";

export default function Menu() {
  async function pesquisarMovimentacoes(event) {
    event.preventDefault();
    const formulario = new FormData(event.currentTarget);
    const query = new URLSearchParams();

    const campos = [
      "descricao",
      "valorMin",
      "valorMax",
      "dataInicio",
      "dataFim",
    ];

    for (const campo of campos) {
      const valor = formulario.get(campo)?.trim();

      if (valor) {
        query.set(campo, valor);
      }
    }

    const tipo = formulario.get("tipo");
    const situacao = formulario.get("situacao");

    if (tipo) {
      query.set("receita", tipo === "entrada" ? "true" : "false");
    }

    if (situacao) {
      query.set("efetivada", situacao === "efetivada" ? "true" : "false");
    }

    const token = sessionStorage.getItem("token");

    try {
      const resposta = await fetch(`/movimentacoes/pesquisa?${query}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const dados = await resposta.json();
      console.log("Resposta da pesquisa:", JSON.stringify(dados, null, 2));

      if (!resposta.ok) {
        throw new Error(dados.message || "Erro ao pesquisar movimentações");
      }

      console.log("Resposta da pesquisa:", dados);

      const lista = Array.isArray(dados.movimentacoes)
        ? dados.movimentacoes
        : dados.movimentacoes?.movimentacoes;

      if (!Array.isArray(lista)) {
        throw new Error("A pesquisa não retornou uma lista de movimentações.");
      }

      setMovimentacoes(lista);
      setMensagem(lista.length === 0 ? "Nenhuma movimentação encontrada." : "");
    } catch (erro) {
      console.error("Erro na pesquisa:", erro);
      setMensagem(erro.message || "Não foi possível pesquisar.");
    }
  }

  async function putMovimentacao(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(formulario));

    dados.receita = dados.receita === "true";
    dados.efetivado = dados.efetivado === "true";

    try {
      const resposta = await fetch(`/movimentacoes/${formulario.dataset.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dados),
      });

      if (!resposta.ok) {
        const erro = await resposta.json();
        setMensagemCadastro(erro.message || "Não foi possível atualizar.");
        return;
      }

      formulario.reset();
      window.location.href = "http://localhost:5173/menu";
      setMensagemCadastro("Movimentação atualizada com sucesso!");
    } catch {
      setMensagemCadastro("Não foi possível conectar à API.");
    }
  }

  function preencherEdicao(mov) {
    const form = document.getElementById("form-modificacao-movimentacao");

    form.dataset.id = mov.id;

    form.elements.namedItem("descricao").value = mov.descricao;
    form.elements.namedItem("valor").value = mov.valor;
    form.elements.namedItem("data").value = mov.data.slice(0, 10);
    form.elements.namedItem("receita").value = String(
      Number(mov.receita) === 1,
    );
    form.elements.namedItem("efetivado").value = String(
      Number(mov.efetivado) === 1,
    );
  }

  async function deleteMovimentacao(id) {
    const token = sessionStorage.getItem("token");
    try {
      const resposta = await fetch(`/movimentacoes/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!resposta.ok) {
        throw new Error("Falha ao excluir movimentação");
      }

      window.location.href = "http://localhost:5173/menu";
    } catch (erro) {
      console.error("Erro ao excluir movimentação:", erro);
    }
  }

  const [mensagemCadastro, setMensagemCadastro] = useState("");
  const token = sessionStorage.getItem("token");

  async function cadastrarMovimentacao(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    const dados = Object.fromEntries(new FormData(formulario));

    dados.receita = dados.receita === "true";
    dados.efetivado = dados.efetivado === "true";

    try {
      const resposta = await fetch("/movimentacoes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(dados),
      });

      if (!resposta.ok) {
        const erro = await resposta.json();
        setMensagemCadastro(erro.message || "Não foi possível cadastrar.");
        return;
      }

      formulario.reset();
      setMensagemCadastro("Movimentação cadastrada com sucesso!");
    } catch {
      setMensagemCadastro("Não foi possível conectar à API.");
    }
  }

  const [movimentacoes, setMovimentacoes] = useState([]);
  const [mensagem, setMensagem] = useState("Carregando movimentações...");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controle = new AbortController();
    async function listarMovimentacoes() {
      const token = sessionStorage.getItem("token");

      if (!token) {
        window.location.replace("/login");
        return;
      }

      try {
        const resposta = await fetch(`/movimentacoes?page=${page}`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controle.signal,
        });

        if (resposta.status === 401) {
          sessionStorage.removeItem("token");
          window.location.replace("/login");
          return;
        }

        if (!resposta.ok) {
          throw new Error("Falha ao buscar movimentações");
        }

        const dados = await resposta.json();
        const lista = dados.movimentacoes.movimentacoes;

        setMovimentacoes(lista);
        setMensagem(
          lista.length === 0 ? "Nenhuma movimentação cadastrada." : "",
        );
      } catch (erro) {
        if (erro.name !== "AbortError") {
          setMensagem("Não foi possível carregar as movimentações.");
        }
      }
    }

    listarMovimentacoes();
    return () => controle.abort();
  }, [page]);

  return (
    <>
      <aside className="menu-lateral">
        <nav aria-label="Menu principal">
          <ul>
            <li>
              <a href="#movimentacoes">Movimentações</a>
            </li>
            <li>
              <a href="#perfil">Perfil</a>
            </li>
            <li>
              <a href="#configuracoes">Configurações</a>
            </li>
          </ul>
        </nav>
      </aside>
      {/* pricipal/movimentacoes --------------------------------- */}
      <main className="conteudo-principal">
        <section id="movimentacoes" aria-labelledby="titulo-movimentacoes">
          <header>
            <h1 id="titulo-movimentacoes">Movimentações</h1>
            <button type="button" popoverTarget="nova-movimentacao">
              + Nova movimentação
            </button>
          </header>
          {/* filtro de movimentações --------------------------------- */}
          <details>
            <summary>Filtrar movimentações</summary>
            <fieldset>
              <legend>Filtros</legend>

              <form
                id="form-filtro-movimentacao"
                onSubmit={pesquisarMovimentacoes}
              >
                <label htmlFor="filtro-descricao">Descrição</label>
                <input
                  id="filtro-descricao"
                  name="descricao"
                  type="text"
                  maxLength={255}
                />

                <label htmlFor="filtro-valor-min">Valor mínimo (R$)</label>
                <input
                  id="filtro-valor-min"
                  name="valorMin"
                  type="number"
                  min="0"
                  step="0.01"
                />

                <label htmlFor="filtro-valor-max">Valor máximo (R$)</label>
                <input
                  id="filtro-valor-max"
                  name="valorMax"
                  type="number"
                  min="0"
                  step="0.01"
                />

                <label htmlFor="filtro-tipo">Tipo</label>
                <select id="filtro-tipo" name="tipo">
                  <option value="">Todos</option>
                  <option value="entrada">Entrada</option>
                  <option value="saida">Saída</option>
                </select>

                <label htmlFor="filtro-situacao">Situação</label>
                <select id="filtro-situacao" name="situacao">
                  <option value="">Todas</option>
                  <option value="efetivada">Efetivada</option>
                  <option value="pendente">Pendente</option>
                </select>

                <label htmlFor="data-inicio">De</label>
                <input id="data-inicio" name="dataInicio" type="date" />

                <label htmlFor="data-fim">Até</label>
                <input id="data-fim" name="dataFim" type="date" />

                <button type="submit">Aplicar filtros</button>
              </form>
            </fieldset>
          </details>
          {/* get principal/movimentacoes ---------------------------------  */}
          <table aria-label="Lista de movimentações">
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">Descrição</th>
                <th scope="col">Tipo</th>
                <th scope="col">Valor</th>
                <th scope="col">Situação</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              {mensagem && (
                <tr>
                  <td colSpan={6} role="status">
                    {mensagem}
                  </td>
                </tr>
              )}

              {movimentacoes.map((mov) => (
                <tr key={mov.id}>
                  <td>
                    {mov.data.slice(0, 10).split("-").reverse().join("/")}
                  </td>
                  <th scope="row">{mov.descricao}</th>
                  <td>{Number(mov.receita) === 1 ? "Entrada" : "Saída"}</td>
                  <td>
                    {Number(mov.valor).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </td>
                  <td>
                    {Number(mov.efetivado) === 1 ? "Efetivada" : "Pendente"}
                  </td>
                  <td>
                    <button
                      type="button"
                      aria-label={`Editar ${mov.descricao}`}
                      popoverTarget="put-movimentacao"
                      onClick={() => preencherEdicao(mov)}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      aria-label={`Excluir ${mov.descricao}`}
                      onClick={() => deleteMovimentacao(mov.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div
            className="paginacao"
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "1rem",
              gap: "1rem",
            }}
          >
            <button
              type="button"
              aria-label="Página anterior"
              disabled={page === 1}
              onClick={() => setPage((atual) => atual - 1)}
            >
              ⬅
            </button>

            <span>Página {page}</span>

            <button
              type="button"
              aria-label="Próxima página"
              disabled={movimentacoes.length < 10}
              onClick={() => setPage((atual) => atual + 1)}
            >
              ➡
            </button>
          </div>
          <section
            id="nova-movimentacao"
            popover="auto"
            aria-labelledby="titulo-nova"
          >
            <h2 id="titulo-nova">Nova movimentação</h2>
            <form id="form-nova-movimentacao" onSubmit={cadastrarMovimentacao}>
              <label htmlFor="nova-descricao">Descrição</label>
              <input
                id="nova-descricao"
                name="descricao"
                type="text"
                maxLength={255}
                required
              />

              <label htmlFor="novo-valor">Valor (R$)</label>
              <input
                id="novo-valor"
                name="valor"
                type="number"
                min="0.01"
                step="0.01"
                required
              />

              <label htmlFor="nova-data">Data</label>
              <input id="nova-data" name="data" type="date" required />

              <label htmlFor="novo-tipo">Tipo</label>
              <select id="novo-tipo" name="receita" required>
                <option value="true">Entrada</option>
                <option value="false">Saída</option>
              </select>

              <label htmlFor="novo-efetivado">Efetivado</label>
              <select id="novo-efetivado" name="efetivado" required>
                <option value="true">Sim</option>
                <option value="false">Não</option>
              </select>

              <button type="submit">Cadastrar movimentação</button>
              <p role="alert">{mensagemCadastro}</p>
            </form>
            <button
              type="button"
              popoverTarget="nova-movimentacao"
              popoverTargetAction="hide"
            >
              Cancelar
            </button>
          </section>
        </section>

        <section
          id="put-movimentacao"
          popover="auto"
          aria-labelledby="titulo-modificacao"
        >
          <h2 id="titulo-modificacao">Editar movimentação</h2>
          <form id="form-modificacao-movimentacao" onSubmit={putMovimentacao}>
            <label htmlFor="modificacao-descricao">Descrição</label>
            <input
              id="modificacao-descricao"
              name="descricao"
              type="text"
              maxLength={255}
              required
            />

            <label htmlFor="modificacao-valor">Valor (R$)</label>
            <input
              id="modificacao-valor"
              name="valor"
              type="number"
              min="0.01"
              step="0.01"
              required
            />

            <label htmlFor="modificacao-data">Data</label>
            <input id="modificacao-data" name="data" type="date" required />

            <label htmlFor="modificacao-tipo">Tipo</label>
            <select id="modificacao-tipo" name="receita" required>
              <option value="true">Entrada</option>
              <option value="false">Saída</option>
            </select>

            <label htmlFor="modificacao-efetivado">Efetivado</label>
            <select id="modificacao-efetivado" name="efetivado" required>
              <option value="true">Sim</option>
              <option value="false">Não</option>
            </select>

            <button type="submit">Atualizar movimentação</button>
            <p role="alert">{mensagemCadastro}</p>
          </form>
          <button
            type="button"
            popoverTarget="put-movimentacao"
            popoverTargetAction="hide"
          >
            Cancelar
          </button>
        </section>

        <section id="perfil" aria-labelledby="titulo-perfil">
          <h2 id="titulo-perfil">Perfil</h2>

          <fieldset>
            <legend>Dados pessoais</legend>

            <label htmlFor="perfil-nome">Nome</label>
            <input
              id="perfil-nome"
              name="nome"
              type="text"
              autoComplete="name"
            />

            <label htmlFor="perfil-email">E-mail</label>
            <input
              id="perfil-email"
              name="email"
              type="email"
              autoComplete="email"
            />

            <button type="button">Salvar dados</button>
          </fieldset>

          <details>
            <summary>Alterar senha</summary>

            <label htmlFor="senha-atual">Senha atual</label>
            <input
              id="senha-atual"
              type="password"
              autoComplete="current-password"
            />

            <label htmlFor="senha-nova">Nova senha</label>
            <input
              id="senha-nova"
              type="password"
              autoComplete="new-password"
            />

            <label htmlFor="senha-confirmacao">Confirmar nova senha</label>
            <input
              id="senha-confirmacao"
              type="password"
              autoComplete="new-password"
            />

            <button type="button">Salvar nova senha</button>
          </details>
        </section>

        <section id="configuracoes" aria-labelledby="titulo-configuracoes">
          <h2 id="titulo-configuracoes">Configurações</h2>

          <fieldset>
            <legend>Tema do site</legend>

            <label>
              <input type="radio" name="tema" value="claro" /> Claro
            </label>

            <label>
              <input type="radio" name="tema" value="escuro" defaultChecked />{" "}
              Escuro
            </label>
          </fieldset>
        </section>
      </main>
    </>
  );
}
