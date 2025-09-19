import { useNavigate } from "react-router-dom";
import "../styles.css";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>Login</h1>

        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Senha" />

        <button>Entrar</button>

        <span
          onClick={() => navigate("/recuperar-senha")}
          className="link"
        >
          Esqueci minha senha
        </span>
      </div>
    </div>
  );
}
