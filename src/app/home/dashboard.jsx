import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../components/config/firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import './dashboard-consolidated.css';


export default function Dashboard() {
  const navigate = useNavigate();
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verifica se o usuário está autenticado
  useEffect(() => {
    console.log('Dashboard: useEffect mounted, subscribing to auth state');
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log('Dashboard: onAuthStateChanged callback, user=', currentUser);
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        setLoading(false);
        navigate('/app');
      }
    });

    const timeoutId = setTimeout(() => {
      console.warn('Dashboard: auth state did not resolve in time, clearing loading');
      setLoading(false);
    }, 8000);

    return () => {
      clearTimeout(timeoutId);
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, [navigate]);

  // Função para fazer logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/app');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Carregando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="wrapper">
      {/* Header/Navbar */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav">
          <li className="nav-item">
            <a 
              className="nav-link" 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                setSidebarExpanded(!sidebarExpanded);
              }}
              role="button"
            >
              <i className="fas fa-bars"></i>
            </a>
          </li>
          <li className="nav-item d-none d-md-inline-block">
            <a href="#" className="nav-link">Home</a>
          </li>
          <li className="nav-item d-none d-md-inline-block">
            <a href="#" className="nav-link">Contactos</a>
          </li>
        </ul>

        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <a className="nav-link" href="#" role="button">
              <i className="fas fa-search"></i>
            </a>
          </li>
          <li className="nav-item dropdown">
            <a className="nav-link" href="#" data-bs-toggle="dropdown">
              <i className="far fa-comments"></i>
              <span className="badge badge-danger navbar-badge">7</span>
            </a>
            <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
              <a href="#" className="dropdown-item">
                <div className="media">
                  <img src="https://via.placeholder.com/50" alt="User Avatar" className="img-size-50 mr-3 img-circle" />
                  <div className="media-body">
                    <h3 className="dropdown-item-title">Airton</h3>
                    <p className="text-sm">Relatório</p>
                    <p className="text-xs text-muted"><i className="far fa-clock mr-1"></i> Há 4h</p>
                  </div>
                </div>
              </a>
              <div className="dropdown-divider"></div>
              <a href="#" className="dropdown-item dropdown-footer">Todas mensagens</a>
            </div>
          </li>
          <li className="nav-item dropdown">
            <a className="nav-link" href="#" data-bs-toggle="dropdown">
              <i className="far fa-bell"></i>
              <span className="badge badge-warning navbar-badge">15</span>
            </a>
            <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
              <span className="dropdown-header">15 Notificações</span>
              <div className="dropdown-divider"></div>
              <a href="#" className="dropdown-item">
                <i className="fas fa-envelope mr-2"></i> Nova tarefa
                <span className="float-right text-muted text-sm">3 mins</span>
              </a>
            </div>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#" role="button">
              <i className="fas fa-th-large"></i>
            </a>
          </li>
          <li className="nav-item dropdown user-menu">
            <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
              <img src="src/app/img/Photo_Mandavela.jpg" className="user-image img-circle shadow" alt="User Image" />
              <span className="d-none d-md-inline">{user?.email?.split('@')[0]}</span>
            </a>
            <ul className="dropdown-menu dropdown-menu-right">
              <li className="user-header bg-primary">
                <img src="src/app/img/Photo_Mandavela.jpg" className="img-circle shadow" alt="User Image" />
                <p>
                  {user?.email}
                  <small>Ativo desde {new Date().getFullYear()}</small>
                </p>
              </li>
              <li className="user-footer">
                <a href="#">Sign out</a>
                <button onClick={handleLogout} className="btn btn-default btn-flat float-right">Sign out</button>
              </li>
            </ul>
          </li>
        </ul>
      </nav>

      {/* Sidebar */}
      <aside className={`main-sidebar sidebar-dark-primary elevation-4 ${!sidebarExpanded ? 'collapsed' : ''}`}>
        <a href="#" className="brand-link">
          <img src="src/app/img/Photo_Mandavela.jpg" alt="AdminLTE Logo" className="brand-image img-circle elevation-3" />
          <span className="brand-text font-weight-light">Computer Scientist</span>
        </a>
        <div className="sidebar">
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" role="navigation" aria-label="Main navigation">
              <li className="nav-item menu-open">
                <a href="#" className="nav-link active">
                  <i className="nav-icon fas fa-tachometer-alt"></i>
                  <p>Dashboard-1<i className="right fas fa-angle-left"></i></p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a href="#" className="nav-link active">
                      <i className="far fa-circle nav-icon"></i>
                      <p>Dashboard-2</p>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="#" className="nav-link">
                      <i className="far fa-circle nav-icon"></i>
                      <p>Dashboard-3</p>
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <i className="nav-icon fas fa-cube"></i>
                  <p>Usuários</p>
                </a>
              </li>
              <li className="nav-item">
                <a href="#" className="nav-link">
                  <i className="nav-icon fas fa-th"></i>
                  <p>Definições<i className="right fas fa-angle-left"></i></p>
                </a>
                <ul className="nav nav-treeview">
                  <li className="nav-item">
                    <a href="#" className="nav-link">
                      <i className="far fa-circle nav-icon"></i>
                      <p>Simple Tables</p>
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Content Wrapper */}
      <div className="content-wrapper">
        {/* Content Header */}
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-12">
                <h1 className="m-0">Projeto Refinaria do Lobito-Cantina PMC</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item"><a href="#">Home</a></li>
                  <li className="breadcrumb-item active">Dashboard</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <section className="content">
          <div className="container-fluid">
            {/* Small boxes (stat boxes) */}
            <div className="row">
              <div className="col-lg-3 col-6">
                <div className="small-box bg-info">
                  <div className="inner">
                    <h3>20</h3>
                    <p>Colaboradores Ativos</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-shopping-cart"></i>
                  </div>
                  <a href="#" className="small-box-footer">+ info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
                            <div className="col-lg-3 col-6">
                <div className="small-box bg-warning">
                  <div className="inner">
                    <h3>97<sup style={{ fontSize: '20px' }}>%</sup></h3>
                    <p>Avaliação de degustação</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-user-plus"></i>
                  </div>
                  <a href="#" className="small-box-footer">+ info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
              <div className="col-lg-3 col-6">
                <div className="small-box bg-success">
                  <div className="inner">
                    <h3>80<sup style={{ fontSize: '20px' }}>%</sup></h3>
                    <p>Nível de Conformidade</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-chart-pie"></i>
                  </div>
                  <a href="#" className="small-box-footer">+ info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>

              <div className="col-lg-3 col-6">
                <div className="small-box bg-danger">
                  <div className="inner">
                    <h3>20<sup style={{ fontSize: '20px' }}>%</sup></h3>
                    <p>Nível de Não Conformidade</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <a href="#" className="small-box-footer">+ info <i className="fas fa-arrow-circle-right"></i></a>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="row">
              <div className="col-lg-7">
                <div className="card">
                  <div className="card-header border-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <h3 className="card-title">Relatório de Vendas</h3>
                      <a href="javascript:void(0);"> download</a>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="d-flex">
                      <p className="d-flex flex-column">
                        <span className="text-bold text-lg">$20.00</span>
                        <span>Vendas em tempo real</span>
                      </p>
                      <p className="ml-auto d-flex flex-column text-right">
                        <span className="text-success">
                          <i className="fas fa-arrow-up"></i> 33.1%
                        </span>
                        <span className="text-muted">Since last month</span>
                      </p>
                    </div>
                    <div className="position-relative mb-4">
                      <canvas id="sales-chart" height="80"></canvas>
                    </div>
                    <div className="d-flex flex-row justify-content-end">
                      <span className="mr-2">
                        <i className="fas fa-square text-primary"></i> Ano Atual
                      </span>
                      <span>
                        <i className="fas fa-square text-gray"></i> Ano Passado
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="card bg-info">
                  <div className="card-header border-0">
                    <h3 className="card-title">Online Store Overview</h3>
                    <div className="card-tools">
                      <button type="button" className="btn btn-info btn-sm" data-bs-toggle="collapse" href="#box-comments">
                        <i className="fas fa-minus"></i>
                      </button>
                    </div>
                  </div>
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-stretch">
                      <div className="text-center">
                        <input type="text" className="knob" readOnly defaultValue={67} data-thickness="0.2" data-angleArc={250} data-angleOffset={-125} data-fgColor="#39CCCC" />
                        <div className="text-white">Visitor</div>
                      </div>
                      <div className="text-center">
                        <input type="text" className="knob" readOnly defaultValue={85} data-thickness="0.2" data-angleArc={250} data-angleOffset={-125} data-fgColor="#39CCCC" />
                        <div className="text-white">Conversion</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="main-footer">
        <strong>Copyright &copy; 2026-2030 <a href="https://adminlte.io">LifeSciences</a>.</strong>
        Todos os direitos reservados.
        <div className="float-right d-none d-sm-inline-block">
          <b>Version</b> 1.0.0
        </div>
      </footer>
    </div>
  );
}
