import { useEffect, useState } from "react";
import api from "./services/api";

function App() {

  const [usuarios, setUsuarios] = useState([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const carregarUsuarios = () => {
    api.get("/usuarios/")
      .then(response => {
        setUsuarios(response.data);
      })
      .catch(error => {
        console.error(error);
      });
  };

  const cadastrarUsuario = async (e) => {
    e.preventDefault();

    try {

      await api.post("/usuarios/", {
        nome,
        email,
        ativo: true
      });

      setNome("");
      setEmail("");

      carregarUsuarios();

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <div className="w-full max-w-4xl p-8">

        <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">
          Cadastro de Usuários
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

          <form
            onSubmit={cadastrarUsuario}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              placeholder="Nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="border rounded-lg p-3"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg p-3"
            />

            <button
              className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
            >
              Cadastrar
            </button>

          </form>
        </div>

        <div className="grid gap-4">

          {usuarios.map((usuario) => (

            <div
              key={usuario.id}
              className="bg-white p-5 rounded-xl shadow"
            >

              <h2 className="text-xl font-semibold">
                👤 {usuario.nome}
              </h2>

              <p className="text-gray-600">
                📧 {usuario.email}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;