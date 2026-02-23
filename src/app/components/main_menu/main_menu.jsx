import './main_menu.css'
import { Link } from 'react-router-dom'

export default function Main_Menu(){
    return (
       
    <nav className="navbar fixed-top navbar-expand-lg ">
     
          <div className="container-fluid">
            
                <img src=" /src/assets/react.svg" alt="my-logo"/>
                       
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">

                <li className="nav-item">
                  <Link to="/app/home" className="nav-link active" aria-current="page" href="#">Início</Link>
                </li>

                <li className="nav-item">
                  <Link to="" className="nav-link active">Contactos</Link>
                </li>

                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle active" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false" >Registro</a>
                  <ul className="dropdown-menu">
                    <li><Link to="/app/novo_cliente" className="dropdown-item">Novo Cliente</Link></li>
                    <li><Link to="" className="dropdown-item">Nova Empresa</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><Link to="/site/features" className="dropdown-item">Eliminar Conta</Link></li>
                  </ul>
                </li>

                <li className="nav-item">
                  <Link to="/app" className="nav-link active" href="#carrossel">Sair</Link>
                </li>
              </ul>
              <form className="d-flex" role="search">
                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                <button className="btn btn-outline-success" type="submit">Search</button>
              </form>
            </div>
          </div>
    </nav>
    )
}