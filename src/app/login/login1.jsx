import { useState } from 'react';
import './login.css';
import { Link } from 'react-router-dom';
//import { auth } from '../../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { auth } from '../components/config/firebase';



export default function Login1(){

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    //const [sucesso, setSucesso] = useState('');
    const [mensagemErro, setMensagemErro] = useState('');

    const changeEmail = (e) => setEmail(e.target.value);
    const changeSenha = (e) => setSenha(e.target.value);

    const navigate = useNavigate();


//Adicione 'e' para o evento e chame e.preventDefault() para evitar recarregamento da página
    function UserLogin(e) {
        e.preventDefault(); //Impede o comportamento padrão do formulário (recarregar a página)
        setMensagemErro(''); //Limpa a mensagem de erro anterior
        // Validação básica
        if (!email || !senha) {
            setMensagemErro('Por favor, preencha todos os campos.');
            return;
        }

// signInWithEmailAndPassword requer a instância 'auth' como primeiro argumento
        signInWithEmailAndPassword(auth, email, senha)
            .then((userCredential) => {
                // Login bem-sucedido!
                const user = userCredential.user;
                console.log('Login bem-sucedido:', user.email);
                // Você pode redirecionar o usuário ou atualizar o estado da aplicação
                // Exemplo: navigation('/dashboard'); (se você estiver usando useNavigate do react-router-dom)
                setMensagemErro('Login realizado com sucesso!'); // Mensagem de sucesso
                navigate('/app/home');               
            })
            .catch((error) => {
                // Ocorreu um erro no login
                console.error('Erro no login:', error.code, error.message);
                let msgParaUsuario = 'Ocorreu um erro desconhecido. Tente novamente.';

                switch (error.code) {
                    case 'auth/invalid-email':
                        msgParaUsuario = 'O formato do e-mail é inválido.';
                        break;
                    case 'auth/user-not-found':
                    case 'auth/wrong-password':
                        msgParaUsuario = 'E-mail ou Senha inválida.';
                        break;
                    case 'auth/user-disabled':
                        msgParaUsuario = 'Esta conta foi desativada.';
                        break;
                    // Você pode adicionar mais casos para outros códigos de erro do Firebase Auth
                    default:
                        msgParaUsuario = error.message;
                }
                setMensagemErro(msgParaUsuario); // Exibe a mensagem de erro no UI
            });
    }

    return (
    <section className='general'>
            <div className='form-container'>
                <h1>Seja Bem-Vindo(a)</h1>
            </div>
 {/*O atributo 'onSubmit' no formulário é mais robusto para lidar com o envio*/}
        <div className="d-flex align-items-center text-center form-container">      
            <form className="form-Login" onSubmit={UserLogin}>                
             
             <img className="perfil" src="src/assets/user-large.svg" alt="foto-perfil" width="200px" height={130}></img> <br/> <br/> 

                     <div className="form-floating">
                        <input onChange={changeEmail} type="email" className="form-control" id="floatingInput" placeholder="name@example.com" /*_mstplaceholder="299455" _msthash="7"*//>
                        <label htmlFor="floatingInput"/*_msttexthash="441363" _msthash="8"*/>E-mail</label>
                    </div>

                    <div className="form-floating">
                        <input onChange={changeSenha} type="password" className="form-control" id="floatingPassword" placeholder="Senha" /*_mstplaceholder="117572" _msthash="9"*//>
                        <label htmlFor="floatingPassword" /*_msttexthash="58318" _msthash="10"*/>Senha</label>
                    </div>
                     
                     <div className="form-check text-start my-3"> 
                        <input className="form-check-input" type="checkbox" value="remember-me" id="checkDefault"/>

                        <label className="form-check-label" htmlFor="checkDefault" /*_msttexthash="246103" _msthash="11"*/> Lembre-se de mim </label> 
                        </div> 
                        
                        <button /*onClick={UserLogin} */className="btn btn-primary w-100 py-2" type="submit"/*_msttexthash="77766" _msthash="12"*/>Entrar</button>

                        {/* Exibe a mensagem de erro ou sucesso */}
                    {mensagemErro && (
                        <div className={`alert ${mensagemErro.includes('sucesso') ? 'alert-success' : 'alert-danger'} mt-3`} role="alert">
                            {mensagemErro}
                        </div>
                    )}
                      {/*
                        //Operador Ternário: sucesso ==1 ? 'faça iiso' : 'faça aquilo'
                        sucesso === 'N' ? <div className="alert alert-danger mt-3" role="alert">E-mail ou Senha Inválida!</div> : null
                         */}
                        <div className='login-link mt-5'>
                            <Link to="/app/reset_senha" className="mx-6">Esqueci minha senha </Link>
                            <Link to="/app/nova_conta" className="mx-4">Criar Conta </Link>
                        </div>

                         <p className="mt-5 mb-3 text-body-secondary"/* _msttexthash="1359306" _msthash="13"*/>© Desenvolvido por Gelson Mandavela-2026</p>
            </form>        
        </div>
    </section>
    );
}                    