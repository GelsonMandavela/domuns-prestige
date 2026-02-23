import './reset_senha.css';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../components/config/firebase';

export default function Reset_Senha(){

    const [email, setEmail] = useState('');
    const [mensagem, setMensagem] = useState('');

    function Regain(){
      if (!email || !email.includes('@')) {
      setMensagem('Por favor, insira um email válido.');
      return;
    }
    sendPasswordResetEmail(auth, email)
      .then(() => {
        setMensagem('Email de recuperação enviado com sucesso!');
      })
      .catch(error => {
        setMensagem(`Erro ao enviar email: ${error.code} - ${error.message}`);
      });
        /*
        sendPasswordResetEmail(email)
        .then(userCredential=>{const user = userCredential.user;
         alert('Email enviado com sucesso!', user);})
        .catch(error=>{setMensagem('Erro ao enviar email: ', error.code, error.message)})*/
    }
    return (
    <section className='general'>        
      <div className='form-container'>
        <h1>Recuperação de Senha</h1>
      </div>

        <div className="d-flex align-items-center text-center form-container">        
            <form className="form-Login">                 
             <img className="perfil" src="/src/assets/user-large.svg" alt="foto-perfil" width="200px" height={130}></img> <br/> <br/> 
             {/*<img className="perfil" src="/src/assets/user-large.svg" alt="foto-perfil" width="200px" height={130} /> <br /><br /> */}

              <div className="form-floating">
                <input
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="form-control"
              id="floatingInput"
              placeholder="name@example.com"
              /*_mstplaceholder="299455" _msthash="7"*/
            />  
                <label htmlFor="floatingInput" /*_msttexthash="441363" _msthash="8"*/>email</label> </div> 
                
                        <button onClick={Regain} className="btn btn-primary w-100 py-2" type="button" /*_msttexthash="77766" _msthash="12"*/>Enviar</button>

                        {mensagem && (
            <div className={`alert ${mensagem.includes('Erro') ? 'alert-danger' : 'alert-success'} mt-3`} role="alert">
              {mensagem}
            </div>
          )}
                        {/*//Operador Ternário: sucesso ==1 ? 'faça iiso' : 'faça aquilo'
                        mensagem.length > 0 ? <div className="alert alert-danger mt-3" role="alert">{mensagem}</div> : null*/}

                        <div className='login-link mt-5'>
                            <Link to="/app" className="mx-3">Efetuar Login </Link>
                            <Link to="/app/nova_conta" className="mx-4">Criar Conta </Link>
                        </div>

                         <p className="mt-5 mb-3 text-body-secondary" /*_msttexthash="1359306" _msthash="13"*/>© Desenvolvido por Gelson Mandavela-2025</p>
            </form>        
        </div>
    </section>
    )
}