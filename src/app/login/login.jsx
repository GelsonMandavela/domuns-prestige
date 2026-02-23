import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./login.css"

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [rememberMe, setRememberMe] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        
        // Validação básica
        if (!email || !password) {
            setError("Por favor, preencha todos os campos")
            return
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Por favor, insira um e-mail válido")
            return
        }

        setLoading(true)
        try {
            // Aqui você faria a autenticação
            // const response = await login(email, password)
            // if (response.success) navigate("/app")
            
            // Simulação temporária
            setTimeout(() => {
                setLoading(false)
                navigate("/app")
            }, 1000)
        } catch (error) {
            console.error("Erro ao fazer login:", error)
            setError("Erro ao fazer login. Tente novamente.")
            setLoading(false)
        }
    }

    return (
        
        
        <div className="login-page bg-body-secondary">
            <div className="login-box">
                <nav className="navbar fixed-top navbar-expand-lg">
                    <div className="container-fluid">
                        <div className="btn-group">
                            <button type="button" className="btn btn-primary key-toggle" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
                                <b>Voltar</b>
                            </button>
                        </div>
                    </div>
                </nav>

                <div className="card">
                    <div className="card-body login-card-body">
                        <p className="login-box-msg">Acesse a sua conta</p>
                        
                        {error && (
                            <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                {error}
                                <button type="button" className="btn-close" onClick={() => setError("")}></button>
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="input-group mb-3">
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="E-mail"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                />
                                <div className="input-group-text">
                                    <span className="bi bi-envelope"></span>
                                </div>
                            </div>

                            <div className="input-group mb-3">
                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Senha"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={loading}
                                />
                                <div className="input-group-text">
                                    <span className="bi bi-lock-fill"></span>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-8">
                                    <div className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id="flexCheckDefault"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            disabled={loading}
                                        />
                                        <label className="form-check-label" htmlFor="flexCheckDefault">
                                            Lembre-se de mim
                                        </label>
                                    </div>
                                </div>
                                <div className="col-4">
                                    <div className="d-grid gap-2">
                                        <button
                                            type="submit"
                                            className="btn btn-primary"
                                            disabled={loading}
                                        >
                                            {loading ? "Entrando..." : "Entrar"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>

                        <div className="social-auth-links text-center mb-3 d-grid gap-2">
                            <a href="#" className="btn btn-primary" onClick={(e) => e.preventDefault()}>
                                <i className="bi bi-facebook me-2"></i> Entrar com Facebook
                            </a>
                            <a href="#" className="btn btn-danger" onClick={(e) => e.preventDefault()}>
                                <i className="bi bi-google me-2"></i> Entrar com Google
                            </a>
                        </div>

                        <p className="mb-1">
                            <a href="/reset-senha">Esqueci minha senha</a>
                        </p>
                        <p className="mb-0">
                            <a href="/new-account" className="text-center">
                                Criar uma nova conta
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
