export default function Menu() {
  return (
    <nav className="navbar fixed-top navbar-expand-lg ">
     
          <div className="container-fluid">

            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            

            <div class="btn-group">
  <button type="button" className="btn btn-primary key-toggle" href="#">Domuns Prestige<img src=" src/app/img/react.svg" alt="24"/>
  </button>
</div> 
            
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">

 <div class="btn-group">
  <a className="btn btn-primary key-toggle" href="#banner"> Informações
  </a>
</div>

 <div class="btn-group">
  <a className="btn btn-primary key-toggle" href="#carrossel"> Imagens
  </a>
</div>             
                             
<div class="btn-group">
  <button type="button" className="btn btn-primary key-toggle" data-bs-toggle="dropdown" aria-expanded="false">
    Usuário
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="/login">Login</a></li>
    <li><a class="dropdown-item" href="/app/nova_conta">Criar Conta</a></li>
    <li><a class="dropdown-item" href="/app/reset_senha">Recuperar Senha</a></li>
    <li><hr className="dropdown-divider" /></li>
    <li><a class="dropdown-item" href="#">Eliminar Conta</a></li>
  </ul>
</div>

 <div class="btn-group">
  <a className="btn btn-primary key-toggle" href="#"> Candidaturas
  </a>
</div> 

              </ul>
              <form className="d-flex" role="search">
                <input className="form-control me-2" type="search" placeholder="peqsuisa" aria-label="Search" />
                <button className="btn btn-secondary" type="submit">Pesquisar</button>
              </form>
            </div>
          </div>
    </nav>
  )
}