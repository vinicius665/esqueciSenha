import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import RecuperarSenha from "./pages/recuperarSenha";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
