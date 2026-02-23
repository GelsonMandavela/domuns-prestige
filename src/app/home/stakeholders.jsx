import './home.css';
import Main_Menu from '../components/main_menu/main_menu';
import Lista_Clientes from '../dados/lista_clientes';
import { useEffect, useState } from 'react';
import { clientService } from '../dados/clientService';
import { Link } from 'react-router-dom';

export default function Home() {
  
  const [clientes, setClientes] = useState([]);
  const [termoPesquisa, setTermoPesquisa] = useState('');
  const [filtrados, setFiltrados] = useState([]);
  const [tipoFiltro, setTipoFiltro] = useState('geral');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarDados() {
      setCarregando(true);
      setErro('');
      try {
        const lista = await clientService();
        setClientes(lista);
        setFiltrados(lista);
        if (lista.length === 0) {
          console.warn('⚠️ Nenhum cliente encontrado no Firestore. Verifique a coleção "Lista_Clientes".');
        }
      } catch (err) {
        console.error('❌ Erro ao carregar clientes:', err);
        setErro('Erro ao carregar clientes. Verifique a conexão com Firestore.');
      } finally {
        setCarregando(false);
      }
    }
    carregarDados();
  }, []);

  const handleClienteDeletado = (clienteId) => {
    // Remove cliente da lista após deletar
    const novaLista = clientes.filter(c => c.id !== clienteId);
    setClientes(novaLista);
    setFiltrados(novaLista);
  };

  function handlePesquisa() {
    const termo = termoPesquisa.toLowerCase();

    const resultado = clientes.filter((cliente) => {
      switch (tipoFiltro) {
        case 'nome':
          return cliente.nome.toLowerCase().includes(termo);
        case 'email':
          return cliente.email.toLowerCase().includes(termo);
        case 'tel':
          return cliente.tel.toLowerCase().includes(termo);
        case 'geral':
        default:
          return (
            cliente.nome.toLowerCase().includes(termo) ||
            cliente.email.toLowerCase().includes(termo) ||
            cliente.tel.toLowerCase().includes(termo)
          );
      }
    });

    setFiltrados(resultado);
  }


  return (
    <div>
      <Main_Menu />
      <div className='container mt-4'>
        <h1 className='mb-4'>Clientes Cadastrados</h1>
        <Link to="/app/novo_cliente" className="mx-3">/app/novo_cliente </Link>

        {carregando && <p className="alert alert-info">Carregando clientes...</p>}
        {erro && <p className="alert alert-danger">{erro}</p>}

        <div className='row align-items-center mb-4'>

          <div className='col-4'>
            <button className="btn btn-primary" type="submit">Add Cliente</button>
          </div>

          <div className='col-8'>
            <div className="input-group">
              <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Filtro</button>

              <ul className="dropdown-menu">
                <li><button className="dropdown-item" onClick={() => setTipoFiltro('nome')}>Por Nome</button></li>
                <li><button className="dropdown-item" onClick={() => setTipoFiltro('email')}>Por Email</button></li>
                <li><button className="dropdown-item" onClick={() => setTipoFiltro('tel')}>Por Telefone</button></li>
                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item" onClick={() => setTipoFiltro('geral')}>Geral</button></li>
              </ul>

              <input
                type="text"
                className="form-control"
                placeholder="Pesquisar cliente..."
                value={termoPesquisa}
                onChange={(e) => setTermoPesquisa(e.target.value)}
              />
              <button className="btn btn-secondary" type="button" onClick={handlePesquisa}>🔍Pesquisar</button>              
            </div>
          </div>          
        </div>

        {/* 🧾 Lista filtrada */}
        <Lista_Clientes clientes={filtrados} onClienteDeletado={handleClienteDeletado} />
      </div>
    </div>
  );
}
