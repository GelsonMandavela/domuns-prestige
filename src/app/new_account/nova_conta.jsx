import { useState } from 'react';
import './nova_conta.css';
import { Link, useNavigate } from 'react-router-dom'; // Importe useNavigate para redirecionamento
import { auth } from '../components/config/firebase';
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";

export default function Nova_Conta(){

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [tipoMensagem, setTipoMensagem] = useState(''); // Para 'alert-success' ou 'alert-danger'
    const navigate = useNavigate(); // Hook para redirecionar
    const navigateTo = useNavigate();

async function CadastrarUsuario(e) { // Marque a função como async para usar await
        e.preventDefault(); // Impede o recarregamento da página

        setMensagem(''); // Limpa mensagens anteriores
        setTipoMensagem('');

        if (!email || !senha) {
            setMensagem('Informe o e-mail e a senha para continuar!');
            setTipoMensagem('alert-danger');
            return;
        }
        try {
            // Chame createUserWithEmailAndPassword com a instância 'auth'
            const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
            const user = userCredential.user;

            // Enviar e-mail de verificação
            await sendEmailVerification(user); // sendEmailVerification agora é uma função independente que recebe o user
            console.log("Usuário criado com sucesso e e-mail de verificação enviado!", user);
            setMensagem("Conta criada com sucesso! Enviamos um e-mail de verificação para " + user.email + ".");
            setTipoMensagem('alert-success');
            navigateTo('/app/login'); 
            
            // Opcional: Redirecionar após um tempo ou para uma página de sucesso
            setTimeout(() => {
                navigate('/app'); // Redireciona para a página de login
            }, 3000); // 3 segundos antes de redirecionar

        } catch (error) {
            console.error('Erro ao criar usuário:', error.code, error.message);
            let msgParaUsuario = 'Ocorreu um erro desconhecido. Tente novamente.';
            setTipoMensagem('alert-danger');

            // Tratamento de erros mais específico
            switch (error.code) {
                case 'auth/weak-password':
                    msgParaUsuario = 'A senha é muito fraca. Ela deve ter pelo menos 6 caracteres.';
                    break;
                case 'auth/email-already-in-use':
                    msgParaUsuario = 'O endereço de e-mail já está em uso.';
                    break;
                case 'auth/invalid-email':
                    msgParaUsuario = 'O endereço de e-mail é inválido.';
                    break;
                case 'auth/operation-not-allowed':
                    msgParaUsuario = 'Criação de conta por e-mail/senha não está habilitada. Verifique as configurações do Firebase.';
                    break;
                default:
                    msgParaUsuario = `Erro: ${error.message}`; // Mensagem de erro mais genérica
            }
            setMensagem(msgParaUsuario);
        }
    }
    return (
    <section className='general'>        
        <div className='form-container'>
                <h1>Crie sua conta de forma fácil e segura!</h1>
        </div>

        <div className="d-flex align-items-center text-center form-container">
{/* Use onSubmit no form e type="submit" no botão */}                
            <form className="form-Login" onSubmit={CadastrarUsuario}>                
             
             <img className="perfil" src="/src/assets/user-large.svg" alt="foto-perfil" width="200px" height={130}></img> <br/> <br/> 
             {/*<img className="perfil" src="/src/assets/user-large.svg" alt="foto-perfil" width="200px" height={130} /> <br /> <br />*/}

              <div className="form-floating">
                <input
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            className="form-control"
                            id="floatingInput"
                            placeholder="name@example.com"
                            value={email} // Garante que o input reflita o estado
                            /*_mstplaceholder="299455" _msthash="7"*//> 
                <label htmlFor="floatingInput" /*_msttexthash="441363" _msthash="8"*/>email</label> </div>
                
                 <div className="form-floating" > 
                        <input
                            type="password"
                            className="form-control"
                            id="floatingPassword"
                            placeholder="Senha"/>
                     <label htmlFor="floatingPassword" /*_msttexthash="58318" _msthash="10"*/>senha</label> </div>

                     <div className="form-floating" onSubmit={CadastrarUsuario}> 
                        <input
                            onChange={(e) => setSenha(e.target.value)}
                            type="password"
                            className="form-control"
                            id="floatingPassword"
                            placeholder="Senha"
                            value={senha} // Garante que o input reflita o estado
                            /*_mstplaceholder="117572" _msthash="9"*//>
                     <label htmlFor="floatingPassword" /*_msttexthash="58318" _msthash="10"*/>confirmar senha</label> </div>
                        
                        <button onClick={CadastrarUsuario} className="btn btn-primary w-100 py-2" type="submit"/* _msttexthash="77766" _msthash="12"*/>Criar Conta</button>

{/* Exibe a mensagem de feedback */}
                    {mensagem.length > 0 && (
                        <div className={`alert ${tipoMensagem} mt-3`} role="alert">
                            {mensagem}
                        </div>
                    )}

                        {/*//Operador Ternário: sucesso ==1 ? 'faça iiso' : 'faça aquilo'
                        mensagem.length > 0 ? <div className="alert alert-danger mt-3" role="alert">{mensagem}</div> : null*/}

                        <div className='login-link mt-5'>
                            <Link to="/app" className="">Efetuar Login </Link>
                        </div>

                         <p className="mt-5 mb-3 text-body-secondary"/* _msttexthash="1359306" _msthash="13"*/>© Desenvolvido por Gelson Mandavela-2025</p>
            </form>        
        </div>
    </section>
    );
}                
