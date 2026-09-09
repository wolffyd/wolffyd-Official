import { http } from 'msw'

export const handlers = [
  http.get('/api/user', ({ request }) => {
    const body = JSON.stringify({ id: 1, name: 'Wolffyd', role: 'Developer' })
    return new Response(body, {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }),
]
