import '../assets/css/Login.css' // 👈 Importamos el CSS

function Login() {
  return (
    <div>
      <h1>Iniciar Sesión</h1>
      <form className="login-form"> {/* 👈 Agregamos la clase */}
        <div>
          <label>Email:</label><br />
          <input type="email" placeholder="Ingresa tu email" />
        </div>
        <div>
          <label>Contraseña:</label><br />
          <input type="password" placeholder="Ingresa tu contraseña" />
        </div>
        <button type="submit">Entrar</button>
      </form>
    </div>
  )
}

export default Login

  