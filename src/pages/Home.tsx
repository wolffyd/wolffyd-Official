import React, { useEffect, useState } from 'react'
import axios from 'axios'

type User = {
  id: number
  name: string
  role: string
}

export default function Home(): JSX.Element {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    let mounted = true
    axios.get('/api/user').then((res) => {
      if (mounted) setUser(res.data as User)
    })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <main className="container home-page">
      <h1>Home</h1>
      {user ? (
        <div>
          <p>
            Hello, <strong>{user.name}</strong>
          </p>
          <pre>{JSON.stringify(user, null, 2)}</pre>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </main>
  )
}
