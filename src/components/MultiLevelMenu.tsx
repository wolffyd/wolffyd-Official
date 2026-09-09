import React, { useState } from 'react'
import { Link } from 'react-router-dom'

type MenuItem = { title: string; to?: string }
type MenuGroup = { title: string; items: MenuItem[] }

export default function MultiLevelMenu({ data }: { data: MenuGroup[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <ul className="multi-menu">
      {data.map((group, idx) => (
        <li key={idx} onMouseEnter={() => setOpenIdx(idx)} onMouseLeave={() => setOpenIdx(null)}>
          <span className="group-title">{group.title}</span>
          {openIdx === idx && (
            <ul className="submenu">
              {group.items.map((it, i) => (
                <li key={i}>
                  {it.to ? <Link to={it.to}>{it.title}</Link> : <span>{it.title}</span>}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  )
}
