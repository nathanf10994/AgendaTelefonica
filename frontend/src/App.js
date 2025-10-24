import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import ContatoForm from "./components/ContatoForm";
import ContatoList from "./components/ContatoList";

function App() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">📞 Agenda Telefônica</h2>

      <nav className="mb-4">
        <NavLink
          to="/AdicionarContato"
          className={({ isActive }) =>
            `btn me-2 ${isActive ? "btn-primary" : "btn-outline-primary"}`
          }
        >
          Adicionar Contato
        </NavLink>

        <NavLink
          to="/PesquisarContatos"
          className={({ isActive }) =>
            `btn ${isActive ? "btn-primary" : "btn-outline-primary"}`
          }
        >
          Pesquisar Contatos
        </NavLink>
      </nav>

      <Routes>
        <Route path="/AdicionarContato" element={<ContatoForm />} />
        <Route path="/PesquisarContatos" element={<ContatoList />} />
        <Route path="*" element={<ContatoForm />} />
      </Routes>
    </div>
  );
}

export default App;
