 import { useState, useEffect, use } from "react"
 function App() {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [logado, setLogado] = useState(false)
  const [erro, setErro] = useState("")


  useEffect(() => {
    const logadoStorage = localStorage.getItem("Logado")
    if (logadoStorage) {
      setLogado(true)
    }
  }, [])

  useEffect(() => {
    if (logado) {
      localStorage.setItem("Logado", logado)
    }
  }, [logado])

  function handleLogin(event) {
    event.preventDefault()

    if (email === "graziilacerda19@gmail.com" && senha === "123456") {
      setLogado(true)
      setErro("")
    } else {
      setErro("Email ou senha incorretos!")
    }
  }

  function handleLogout() {
    setLogado(false)
    setEmail("")
    setSenha("")
  }

  if (logado) {
    return (
      <div>
        <h1>Bem-Vindo ao Dashboard!</h1>
        <p>Usuário logado: {email}</p>
      <button onClick={handleLogout}>Sair</button>
      </div>
    )
  }

  return (
    <>
    <h1>Login</h1>
    <form onSubmit={handleLogin}>
      <div>
        <label>Email:</label>
        <input type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label>Senha:</label>
        <input type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)} />
      </div>

      {erro && <p>{erro}</p>}
      <button type="submit">Entrar</button>
    </form>
    </>
  )
}
 
export default App
