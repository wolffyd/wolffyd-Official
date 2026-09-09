import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register(): JSX.Element {
  const navigate = useNavigate()

  function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    // stub: perform register
    navigate('/')
  }

  return (
    <div className="auth-page container">
      <h2>注册</h2>
      <form onSubmit={handleRegister} className="auth-form">
        <label>
          账号
          <input name="username" />
        </label>
        <label>
          密码
          <input type="password" name="password" />
        </label>
        <button type="submit">注册</button>
      </form>
    </div>
  )
}
