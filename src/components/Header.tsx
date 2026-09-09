import React from 'react'
import { Link } from 'react-router-dom'
import { Layout, Menu, Button } from 'antd'

const { Header: AntHeader } = Layout

export default function Header(): JSX.Element {
  const items = [
    {
      key: 'products',
      label: '产品',
      children: [
        { key: 'models', label: <Link to="/menu/models">大模型</Link> },
        { key: 'products', label: <Link to="/menu/products">产品</Link> },
      ],
    },
    {
      key: 'solutions',
      label: '解决方案',
      children: [
        { key: 'industry', label: <Link to="/menu/industry">行业</Link> },
        { key: 'enterprise', label: <Link to="/menu/enterprise">企业</Link> },
      ],
    },
  ]

  return (
    <AntHeader className="site-header">
      <div className="header-inner">
        <div className="logo">
          <Link to="/">Wolffyd</Link>
        </div>
        <Menu mode="horizontal" items={items as any} triggerSubMenuAction="hover" />
        <div className="auth-links">
          <Link to="/login">
            <Button type="link">登录</Button>
          </Link>
          <Link to="/register">
            <Button type="primary">注册</Button>
          </Link>
        </div>
      </div>
    </AntHeader>
  )
}
