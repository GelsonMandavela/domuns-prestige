import './lista_clientes.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../components/config/firebase';
import penIcon from '../../assets/pen-to-square.svg';
import trashIcon from '../../assets/trash-can.svg';

export default function Lista_Clientes({ clientes, onClienteDeletado }) {
  const navigate = useNavigate();
  const [clienteEmAcao, setClienteEmAcao] = useState(null);
  const [tipoAcao, setTipoAcao] = useState(null); // 'editar' ou 'deletar'
  const [deletando, setDeletando] = useState(false);

  // Validação: se clientes for undefined ou não for array
  const clientesValidos = Array.isArray(clientes) ? clientes : [];

  const handleEditar = (cliente) => {
    setClienteEmAcao(cliente);
    setTipoAcao('editar');
  };

  const handleDeletar = (cliente) => {
    setClienteEmAcao(cliente);
    setTipoAcao('deletar');
  };

  const confirmarAcao = async () => {
    if (tipoAcao === 'editar') {
      // Navega para edição (passando dados do cliente via state)
      navigate('/app/novo_cliente', { state: { clienteEditar: clienteEmAcao } });
      fecharModal();
    } else if (tipoAcao === 'deletar') {
      await confirmarDelecao();
    }
  };

  const confirmarDelecao = async () => {
    setDeletando(true);
    try {
      await deleteDoc(doc(db, 'Lista_Clientes', clienteEmAcao.id));
      console.log(`✅ Cliente ${clienteEmAcao.nome} deletado com sucesso`);
      if (onClienteDeletado) {
        onClienteDeletado(clienteEmAcao.id);
      }
      fecharModal();
      alert('Cliente deletado com sucesso!');
    } catch (error) {
      console.error('❌ Erro ao deletar cliente:', error);
      alert('Erro ao deletar cliente. Tente novamente.');
    } finally {
      setDeletando(false);
    }
  };

  const fecharModal = () => {
    setClienteEmAcao(null);
    setTipoAcao(null);
  };

  return (
    <>
      <table className="table table-hover table-bordered caption-top">
        <caption>Lista de Usuários</caption>
        
        <thead>
          <tr className="table-secondary">
            <th scope="col">Código</th>
            <th scope="col">Nome</th>
            <th scope="col">Telemóvel</th>
            <th scope="col">Endereço</th>
            <th scope="col">E-Mail</th>
            <th scope="col">Editar</th>
            <th scope="col">Deletar</th>
          </tr>
        </thead>
        <tbody className="table-group-divider">
          {clientesValidos.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center text-muted">Nenhum cliente encontrado.</td>
            </tr>
          ) : (
            clientesValidos.map((cliente) => (
              <tr key={cliente.id || Math.random()}>
                <th scope="row">{cliente.id ? cliente.id.substring(0, 8) : '-'}</th>
                <td>{cliente.nome || '-'}</td>
                <td>{cliente.tel || '-'}</td>
                <td>{cliente.endereco || '-'}</td>
                <td>{cliente.email || '-'}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => handleEditar(cliente)}
                    title="Editar cliente"
                  >
                    <img src={penIcon} alt="editar" width="20" height="20" />
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeletar(cliente)}
                    title="Deletar cliente"
                  >
                    <img src={trashIcon} alt="deletar" width="20" height="20" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Modal de Confirmação */}
      {clienteEmAcao && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {tipoAcao === 'editar' ? '✏️ Editar Cliente' : '🗑️ Deletar Cliente'}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={fecharModal}
                ></button>
              </div>
              <div className="modal-body">
                {tipoAcao === 'editar' ? (
                  <p>Deseja editar o cliente <strong>{clienteEmAcao.nome}</strong>?</p>
                ) : (
                  <p className="text-danger">
                    ⚠️ Tem certeza que deseja <strong>DELETAR</strong> o cliente <strong>{clienteEmAcao.nome}</strong>?
                    <br />
                    <small>Esta ação não pode ser desfeita.</small>
                  </p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={fecharModal}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className={`btn ${tipoAcao === 'editar' ? 'btn-primary' : 'btn-danger'}`}
                  onClick={confirmarAcao}
                  disabled={deletando}
                >
                  {deletando ? 'Processando...' : tipoAcao === 'editar' ? 'Editar' : 'Deletar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


