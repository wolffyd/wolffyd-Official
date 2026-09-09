import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(): JSX.Element {
  const navigate = useNavigate()

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    // stub: perform auth
    navigate('/')
  }

  return (
    <div className="auth-page container">
      <h2>登录</h2>
      <form onSubmit={handleLogin} className="auth-form">
        <label>
          账号
          <input name="username" />
        </label>
        <label>
          密码
          <input type="password" name="password" />
        </label>
        <button type="submit">登录</button>
      </form>
    </div>
  )
}
