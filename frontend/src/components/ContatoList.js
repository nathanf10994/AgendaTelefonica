import React, { useEffect, useState } from "react";
import { getContatos, deleteContato, updateContato } from "./ApiService";

export default function ContatoList() {
  const [contatos, setContatos] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [editarContato, setEditarContato] = useState(null);
  const [erroTelefone, setErroTelefone] = useState("");
  const [mensagemSucesso, setMensagemSucesso] = useState("");

  const carregarContatos = async () => {
    const data = await getContatos();
    setContatos(data);
  };

  useEffect(() => {
    carregarContatos();
  }, []);

  const removerContato = async (id) => {
    if (window.confirm("Tem certeza que deseja excluir este contato?")) {
      await deleteContato(id);
      carregarContatos();
    }
  };

  const abrirEdicao = (contato) => {
    setEditarContato({
      ...contato,
      telefones: contato.telefones.map((t) => ({ numero: t.numero })),
    });
    setErroTelefone("");
  };

  const handleAddTelefone = () => {
    setEditarContato({
      ...editarContato,
      telefones: [...editarContato.telefones, { numero: "" }],
    });
  };

  const handleRemoveTelefone = (index) => {
    const novos = editarContato.telefones.filter((_, i) => i !== index);
    setEditarContato({
      ...editarContato,
      telefones: novos.length ? novos : [{ numero: "" }],
    });
    validarTelefones(novos);
  };

  const validarTelefone = (telefone) => {
    const regex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/; // aceita 8 ou 9 dígitos
    return regex.test(telefone);
  };

  const validarTelefones = (lista) => {
    const validos = lista.filter((t) => t.numero.trim() !== "");
    if (validos.length === 0) {
      setErroTelefone("É obrigatório informar pelo menos um telefone válido.");
      return false;
    }
    const todosValidos = validos.every((t) => validarTelefone(t.numero));
    if (!todosValidos) {
      setErroTelefone(
        "Verifique: todos os telefones devem estar no formato (99) 99999-9999 ou (99) 9999-9999."
      );
      return false;
    }
    setErroTelefone("");
    return true;
  };

  const handleChangeTelefone = (index, value) => {
    let v = value.replace(/\D/g, "");
    if (v.length > 11) v = v.slice(0, 11);

    if (v.length > 2) {
      const ddd = v.slice(0, 2);
      let numero = v.slice(2);

      if (numero.length <= 4) {
        // número incompleto
        numero = numero;
      } else if (numero.length <= 8) {
        // número com 8 dígitos
        numero = numero.replace(/^(\d{4})(\d{0,4})$/, "$1-$2");
      } else {
        // número com 9 dígitos
        numero = numero.replace(/^(\d{5})(\d{0,4})$/, "$1-$2");
      }

      v = `(${ddd}) ${numero}`;
    } else if (v.length > 0) {
      v = `(${v}`;
    }

    const novos = [...editarContato.telefones];
    novos[index].numero = v;
    setEditarContato({ ...editarContato, telefones: novos });

    validarTelefones(novos);
  };

  const salvarEdicao = async () => {
    if (!editarContato) return;
    if (!validarTelefones(editarContato.telefones)) return;

    const dto = {
      nome: editarContato.nome,
      idade: editarContato.idade,
      telefones: editarContato.telefones
        .filter((t) => validarTelefone(t.numero))
        .map((t) => t.numero),
    };

    await updateContato(editarContato.id, dto);
    setEditarContato(null);
    carregarContatos();

    setMensagemSucesso("Contato atualizado com sucesso!");
    setTimeout(() => setMensagemSucesso(""), 3000);
  };

  const contatosFiltrados = contatos.filter(
    (c) =>
      c.nome.toLowerCase().includes(filtro.toLowerCase()) ||
      c.telefones?.some((t) => t.numero.includes(filtro))
  );

  return (
    <div className="card p-4 shadow-sm position-relative">
      <h5 className="mb-3">Pesquisar Contatos</h5>

      {mensagemSucesso && (
        <div
          className="alert alert-success text-center position-absolute w-100"
          style={{
            top: 0,
            left: 0,
            zIndex: 1050,
            borderRadius: "0",
            animation: "fadeOut 3s forwards",
          }}
        >
          {mensagemSucesso}
        </div>
      )}

      <input
        type="text"
        placeholder="Pesquisar por nome ou número..."
        className="form-control mb-3"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Telefones</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {contatosFiltrados.map((c) => (
            <tr key={c.id}>
              <td>{c.nome}</td>
              <td>{c.idade}</td>
              <td>{c.telefones?.map((t) => t.numero).join(", ")}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => abrirEdicao(c)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removerContato(c.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editarContato && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Editar Contato</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEditarContato(null)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  value={editarContato.nome}
                  onChange={(e) =>
                    setEditarContato({ ...editarContato, nome: e.target.value })
                  }
                  required
                />
                <input
                  type="number"
                  className="form-control mb-3"
                  value={editarContato.idade}
                  onChange={(e) =>
                    setEditarContato({
                      ...editarContato,
                      idade: parseInt(e.target.value),
                    })
                  }
                  required
                />

                <label>Telefones</label>
                {editarContato.telefones.map((t, i) => (
                  <div key={i} className="input-group mb-2">
                    <input
                      className={`form-control ${
                        t.numero && !validarTelefone(t.numero)
                          ? "is-invalid"
                          : ""
                      }`}
                      value={t.numero}
                      placeholder="(99) 99999-9999 ou (99) 9999-9999"
                      onChange={(e) => handleChangeTelefone(i, e.target.value)}
                      required
                    />
                    {editarContato.telefones.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-outline-danger"
                        onClick={() => handleRemoveTelefone(i)}
                      >
                        ❌
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleAddTelefone}
                >
                  + Adicionar telefone
                </button>

                {erroTelefone && (
                  <div className="alert alert-danger mt-2">{erroTelefone}</div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditarContato(null)}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-primary"
                  onClick={salvarEdicao}
                  disabled={!!erroTelefone}
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeOut {
          0% { opacity: 1; }
          80% { opacity: 1; }
          100% { opacity: 0; display: none; }
        }
      `}</style>
    </div>
  );
}
