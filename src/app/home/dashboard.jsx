import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Main_Menu from '../components/main_menu/main_menu';
import { utilizadorAtual } from '../dados/authService';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    utilizadorAtual()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch((requestError) => {
        if (requestError.status === 401) {
          navigate('/app', { replace: true });
          return;
        }
        console.error('Erro ao validar a sessão:', requestError);
        if (active) setError('Não foi possível validar a sessão. Tente novamente.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">A carregar...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="app-records-page">
      <Main_Menu />
      <main className="container mt-5 app-records-card">
        <h1 className="mb-2">Dashboard</h1>
        {user && <p className="text-muted">Sessão iniciada como {user.email}</p>}
        {error && <p className="alert alert-danger" role="alert">{error}</p>}

        <div className="row g-3 mt-2">
          <div className="col-md-6 col-xl-3">
            <section className="card h-100"><div className="card-body">
              <h2 className="h5">Colaboradores ativos</h2><p className="display-6 mb-0">20</p>
            </div></section>
          </div>
          <div className="col-md-6 col-xl-3">
            <section className="card h-100"><div className="card-body">
              <h2 className="h5">Avaliação de degustação</h2><p className="display-6 mb-0">97%</p>
            </div></section>
          </div>
          <div className="col-md-6 col-xl-3">
            <section className="card h-100"><div className="card-body">
              <h2 className="h5">Nível de conformidade</h2><p className="display-6 mb-0">80%</p>
            </div></section>
          </div>
          <div className="col-md-6 col-xl-3">
            <section className="card h-100"><div className="card-body">
              <h2 className="h5">Nível de não conformidade</h2><p className="display-6 mb-0">20%</p>
            </div></section>
          </div>
        </div>
      </main>
    </div>
  );
}
