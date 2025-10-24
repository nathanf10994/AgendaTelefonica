import React, { useState } from "react";
import { addContato } from "./ApiService";

export default function ContatoForm({ onContatoAdicionado }) {
  const [Nome, setNome] = useState("");
  const [Idade, setIdade] = useState("");
  const [Telefones, setTelefones] = useState([""]);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  const handleAddTelefone = () => setTelefones([...Telefones, ""]);

  const handleRemoveTelefone = (index) => {
    const novos = Telefones.filter((_, i) => i !== index);
    setTelefones(novos.length ? novos : [""]);
    validarTelefones(novos);
  };

  const handleChangeTelefone = (index, value) => {
    // Remove tudo que não é número
    let v = value.replace(/\D/g, "");

    // Limita a 11 dígitos (2 do DDD + 9 do número)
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

    const novos = [...Telefones];
    novos[index] = v;
    setTelefones(novos);

    validarTelefones(novos);
  };

  const validarTelefone = (telefone) => {
    const regex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return regex.test(telefone);
  };

  const validarTelefones = (lista) => {
    // Deve ter pelo menos um telefone válido
    const validos = lista.filter((t) => t.trim() !== "");
    if (validos.length === 0) {
      setErro("É obrigatório informar pelo menos um telefone válido.");
      return false;
    }

    const todosValidos = validos.every((t) => validarTelefone(t));
    if (!todosValidos) {
      setErro("Verifique: todos os telefones devem estar no formato (99) 99999-9999 ou (99) 9999-9999.");
      return false;
    }

    setErro("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validarTelefones(Telefones)) return;

    const contato = {
      Nome,
      Idade: parseInt(Idade),
      Telefones: Telefones.filter((t) => validarTelefone(t))
    };

    await addContato(contato);
    if (onContatoAdicionado) onContatoAdicionado();

    setMensagem("✅ Contato salvo com sucesso!");
    setTimeout(() => setMensagem(""), 3000);

    setNome("");
    setIdade("");
    setTelefones([""]);
  };

  return (
    <div className="card p-4 shadow-sm mb-4">
      <h5 className="mb-3">Adicionar Contato</h5>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nome</label>
          <input
            className="form-control"
            value={Nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Idade</label>
          <input
            type="number"
            className="form-control"
            value={Idade}
            onChange={(e) => setIdade(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Telefones</label>
          {Telefones.map((t, i) => (
            <div key={i} className="input-group mb-2">
              <input
                className={`form-control ${t && !validarTelefone(t) ? "is-invalid" : ""}`}
                value={t}
                placeholder="(99) 99999-9999 ou (99) 9999-9999"
                onChange={(e) => handleChangeTelefone(i, e.target.value)}
                required
              />
              {Telefones.length > 1 && (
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

          {erro && <div className="alert alert-danger mt-2">{erro}</div>}
        </div>

        <button className="btn btn-primary" type="submit" disabled={!!erro}>
          Salvar
        </button>
      </form>

      {mensagem && (
        <div className="alert alert-success mt-3 text-center">{mensagem}</div>
      )}
    </div>
  );
}
