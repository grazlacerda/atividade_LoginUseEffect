import { useState } from "react"


export default function TelaInicial() {

  return (
    <div>
        <h1>Login</h1>
        <label htmlFor="email">Email:
            <input placeholder="Email" type="text" id="email"></input>
        </label>
        <label htmlFor="password">Senha:
            <input placeholder="Senha" type="password" id="password"/>
            </label>
    </div>
  )
}
