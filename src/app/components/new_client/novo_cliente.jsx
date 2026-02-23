import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Main_Menu from "../main_menu/main_menu";
import { db } from "../config/firebase"; // caminho ajustado
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";

export default function Novo_Cliente() {
  const location = useLocation();
  const navigate = useNavigate();
  const clienteEditar = location.state?.clienteEditar;

  // Estados para cada campo
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [endereco, setEndereco] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [estaSalvando, setEstaSalvando] = useState(false);

  // Se for edição, preenche os campos
  useEffect(() => {
    if (clienteEditar) {
      setNome(clienteEditar.nome || "");
      setTel(clienteEditar.tel || "");
      setEndereco(clienteEditar.endereco || "");
      setEmail(clienteEditar.email || "");
    }
  }, [clienteEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensagem("");
    setEstaSalvando(true);

    if (!nome || !tel || !endereco || !email) {
      setMensagem("Por favor, preencha todos os campos.");
      setEstaSalvando(false);
      return;
    }

    try {
      const dadosCliente = {
        nome,
        tel,
        endereco,
        email,
        atualizadoEm: new Date()
      };

      if (clienteEditar?.id) {
        // Edita cliente existente
        await updateDoc(doc(db, "Lista_Clientes", clienteEditar.id), dadosCliente);
        setMensagem("✅ Cliente atualizado com sucesso!");
        setTimeout(() => {
          navigate("/app/home");
        }, 1500);
      } else {
        // Cria novo cliente
        await addDoc(collection(db, "Lista_Clientes"), {
          ...dadosCliente,
          criadoEm: new Date()
        });
        setMensagem("✅ Cliente cadastrado com sucesso!");
        // Limpa os campos após salvar
        setNome("");
        setTel("");
        setEndereco("");
        setEmail("");
      }
    } catch (error) {
      console.error("Erro ao salvar cliente:", error);
      setMensagem("❌ Erro ao salvar cliente. Tente novamente.");
    } finally {
      setEstaSalvando(false);
    }
  };

  return (
    <div>
      <Main_Menu />
      <div className="container mt-5">
        <h1>Cadastro de Clientes</h1>

        <form
          className="row g-4 needs-validation"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className="col-lg-6 position-relative">
            <input
              type="text"
              className="form-control"
              placeholder="Nome Completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </div>

          <div className="col-md-6 position-relative">
            <input
              type="tel"
              className="form-control"
              placeholder="Telemóvel"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
              required
            />
          </div>

          <div className="col-md-6 position-relative">
            <input
              type="text"
              className="form-control"
              placeholder="Endereço"
              value={endereco}
              onChange={(e) => setEndereco(e.target.value)}
              required
            />
          </div>

          <div className="col-md-6 position-relative">
            <input
              type="email"
              className="form-control"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="col-12 text-center">
            <button className="btn btn-primary w-50 py-2" type="submit" disabled={estaSalvando}> 
              {estaSalvando ? "Salvando..." : clienteEditar ? "Atualizar" : "Salvar"}
            </button>
          </div>
        </form>

        {/* Mensagem de erro ou sucesso */}
        {mensagem && (
          <div
            className={`alert ${
              mensagem.includes("sucesso") ? "alert-success" : "alert-danger"
            } mt-3 w-50 mx-auto text-center`}
            role="alert"
          >
            {mensagem}
          </div>
        )}
      </div>
    </div>
  );
}
