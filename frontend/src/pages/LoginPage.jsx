import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email.trim() === "" || password.trim() === "") {
            setError("Preencha todos os campos.");
            return;
        }
        setError("");
        // Redireciona para a página de preferências após login
        navigate("/app/preferences");
    };

    return (
        <section id="login-page" className="app-page">
            <div className="login-container card">
                <img
                    src={`${import.meta.env.BASE_URL}img/auri.svg`}
                    alt="Auri, o mascote do Aureum, dando as boas-vindas"
                    className="login-mascot"
                />
                <h2>Bem-vindo de volta</h2>
                <p>Seu futuro vale ouro. Faça o login.</p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="form-input"
                            placeholder="seuemail@dominio.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Senha</label>
                        <input
                            type="password"
                            id="password"
                            className="form-input"
                            placeholder="Sua senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && <p className="error">{error}</p>}

                    <button type="submit" className="btn-primary">
                        Entrar
                    </button>
                </form>

                <div className="login-links">
                    <a href="#">Esqueceu a senha?</a>
                </div>
            </div>
        </section>
    );
}

export default LoginPage;
