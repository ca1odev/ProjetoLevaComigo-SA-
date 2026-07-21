import { useEffect, useState } from "react";
import { consultarCep, formatarCep } from "./api";
import {
  buscarSolicitacoes,
  excluirSolicitacao,
  salvarSolicitacao
} from "./db";

const enderecoInicial = {
  cep: "",
  rua: "",
  bairro: "",
  cidade: "",
  numero: ""
};

const formularioInicial = {
  nome: "",
  telefone: "",
  origem: enderecoInicial,
  destino: { ...enderecoInicial },
  descricao: ""
};

function App() {
  const [formulario, setFormulario] = useState(formularioInicial);
  const [solicitacoes, setSolicitacoes] = useState([]);
  const [mensagem, setMensagem] = useState({ texto: "", tipo: "" });
  const [buscando, setBuscando] = useState({
    origem: false,
    destino: false
  });
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    carregarSolicitacoes();

    const ficarOnline = () => setOnline(true);
    const ficarOffline = () => setOnline(false);

    window.addEventListener("online", ficarOnline);
    window.addEventListener("offline", ficarOffline);

    return () => {
      window.removeEventListener("online", ficarOnline);
      window.removeEventListener("offline", ficarOffline);
    };
  }, []);

  async function carregarSolicitacoes() {
    try {
      const dados = await buscarSolicitacoes();
      setSolicitacoes(dados.sort((a, b) => b.id - a.id));
    } catch (erro) {
      console.error("Erro ao carregar solicitações:", erro);
      mostrarMensagem(
        "Não foi possível carregar as solicitações salvas.",
        "error"
      );
    }
  }

  function mostrarMensagem(texto, tipo) {
    setMensagem({ texto, tipo });
  }

  function alterarCampo(campo, valor) {
    setFormulario((atual) => ({
      ...atual,
      [campo]: valor
    }));
  }

  function alterarEndereco(tipo, campo, valor) {
    setFormulario((atual) => ({
      ...atual,
      [tipo]: {
        ...atual[tipo],
        [campo]: valor
      }
    }));
  }

  async function buscarEndereco(tipo) {
    try {
      setBuscando((atual) => ({ ...atual, [tipo]: true }));

      const dados = await consultarCep(formulario[tipo].cep);

      setFormulario((atual) => ({
        ...atual,
        [tipo]: {
          ...atual[tipo],
          rua: dados.logradouro || "",
          bairro: dados.bairro || "",
          cidade: `${dados.localidade || ""} - ${dados.uf || ""}`
        }
      }));

      mostrarMensagem(
        `Endereço de ${tipo === "origem" ? "origem" : "destino"} encontrado.`,
        "success"
      );
    } catch (erro) {
      mostrarMensagem(erro.message, "error");
    } finally {
      setBuscando((atual) => ({ ...atual, [tipo]: false }));
    }
  }

  async function salvar(evento) {
    evento.preventDefault();

    const novaSolicitacao = {
      ...formulario,
      status: "Salvo localmente",
      data: new Date().toLocaleString("pt-BR")
    };

    try {
      await salvarSolicitacao(novaSolicitacao);
      mostrarMensagem(
        "Solicitação salva com sucesso neste dispositivo.",
        "success"
      );
      setFormulario(formularioInicial);
      await carregarSolicitacoes();
    } catch (erro) {
      console.error("Erro ao salvar solicitação:", erro);
      mostrarMensagem(
        "Não foi possível salvar a solicitação. Tente novamente.",
        "error"
      );
    }
  }

  async function excluir(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir esta solicitação?"
    );

    if (!confirmar) return;

    try {
      await excluirSolicitacao(id);
      await carregarSolicitacoes();
    } catch (erro) {
      console.error("Erro ao excluir solicitação:", erro);
      mostrarMensagem("Não foi possível excluir o pedido.", "error");
    }
  }

  return (
    <>
      <header>
        <div className="header-content">
          <div className="logo">LevaComigo</div>

          <div className={`status ${online ? "" : "offline"}`}>
            <span className="status-dot"></span>
            <span>{online ? "Online" : "Offline"}</span>
          </div>
        </div>
      </header>

      <main>
        <section className="intro">
          <h1>Solicitar uma entrega</h1>
          <p>
            Preencha os dados abaixo. O pedido fica salvo neste dispositivo,
            mesmo se a conexão cair.
          </p>
        </section>

        <section className="card">
          <form onSubmit={salvar}>
            <div className="form-section">
              <h2>Dados do cliente</h2>

              <div className="form-grid">
                <div className="field">
                  <label htmlFor="nome">Nome completo *</label>
                  <input
                    id="nome"
                    type="text"
                    placeholder="Digite seu nome"
                    value={formulario.nome}
                    onChange={(e) => alterarCampo("nome", e.target.value)}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="telefone">Telefone *</label>
                  <input
                    id="telefone"
                    type="tel"
                    placeholder="(48) 99999-9999"
                    value={formulario.telefone}
                    onChange={(e) => alterarCampo("telefone", e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <EnderecoForm
              titulo="Endereço de origem"
              tipo="origem"
              endereco={formulario.origem}
              buscando={buscando.origem}
              onChange={alterarEndereco}
              onBuscar={buscarEndereco}
            />

            <EnderecoForm
              titulo="Endereço de destino"
              tipo="destino"
              endereco={formulario.destino}
              buscando={buscando.destino}
              onChange={alterarEndereco}
              onBuscar={buscarEndereco}
            />

            <div className="form-section">
              <h2>Informações da carga</h2>

              <div className="field">
                <label htmlFor="descricao">Descrição da carga *</label>
                <textarea
                  id="descricao"
                  placeholder="Ex.: Caixa pequena com documentos"
                  value={formulario.descricao}
                  onChange={(e) =>
                    alterarCampo("descricao", e.target.value)
                  }
                  required
                ></textarea>
              </div>
            </div>

            {mensagem.texto && (
              <div className={`message show ${mensagem.tipo}`}>
                {mensagem.texto}
              </div>
            )}

            <div className="form-actions">
              <button className="primary-button" type="submit">
                Salvar solicitação
              </button>
            </div>
          </form>
        </section>

        <section className="requests">
          <h2>Solicitações salvas neste dispositivo</h2>

          {solicitacoes.length === 0 ? (
            <div className="empty">
              Nenhuma solicitação foi cadastrada ainda.
            </div>
          ) : (
            <div className="request-list">
              {solicitacoes.map((item) => (
                <article className="request-item" key={item.id}>
                  <div className="request-info">
                    <strong>{item.nome}</strong>
                    <p>
                      {item.origem.rua} {item.origem.numero} →{" "}
                      {item.destino.rua} {item.destino.numero}
                    </p>
                    <p>{item.descricao}</p>
                    <p>{item.data}</p>
                  </div>

                  <div className="request-meta">
                    <span className="badge">{item.status}</span>
                    <br />
                    <button
                      className="delete-button"
                      type="button"
                      onClick={() => excluir(item.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        LevaComigo • Protótipo de solicitação de entregas
      </footer>
    </>
  );
}

function EnderecoForm({
  titulo,
  tipo,
  endereco,
  buscando,
  onChange,
  onBuscar
}) {
  return (
    <div className="form-section">
      <h2>{titulo}</h2>

      <div className="form-grid">
        <div className="field">
          <label htmlFor={`cep-${tipo}`}>CEP *</label>

          <div className="cep-row">
            <input
              id={`cep-${tipo}`}
              inputMode="numeric"
              placeholder="00000-000"
              maxLength="9"
              value={endereco.cep}
              onChange={(e) =>
                onChange(tipo, "cep", formatarCep(e.target.value))
              }
              required
            />

            <button
              className="small-button"
              type="button"
              disabled={buscando}
              onClick={() => onBuscar(tipo)}
            >
              {buscando ? "Buscando..." : "Buscar"}
            </button>
          </div>
        </div>

        <div className="field">
          <label htmlFor={`rua-${tipo}`}>Rua</label>
          <input
            id={`rua-${tipo}`}
            value={endereco.rua}
            readOnly
          />
        </div>

        <div className="field">
          <label htmlFor={`bairro-${tipo}`}>Bairro</label>
          <input
            id={`bairro-${tipo}`}
            value={endereco.bairro}
            readOnly
          />
        </div>

        <div className="field">
          <label htmlFor={`cidade-${tipo}`}>Cidade</label>
          <input
            id={`cidade-${tipo}`}
            value={endereco.cidade}
            readOnly
          />
        </div>

        <div className="field">
          <label htmlFor={`numero-${tipo}`}>Número *</label>
          <input
            id={`numero-${tipo}`}
            placeholder="Ex.: 120"
            value={endereco.numero}
            onChange={(e) => onChange(tipo, "numero", e.target.value)}
            required
          />
        </div>
      </div>
    </div>
  );
}

export default App;