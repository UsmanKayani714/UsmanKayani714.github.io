import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options)
  if (!res.ok) throw new Error(`API answered ${res.status}`)
  return res.json()
}

export default function App() {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    request('/messages')
      .then(setMessages)
      .catch(() => setError('Could not load messages. Please reload the page.'))
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    setSending(true)
    setError('')
    try {
      const saved = await request('/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      setMessages((current) => [saved, ...current].slice(0, 20))
      setText('')
    } catch {
      setError('Could not send your message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main>
      <h1>Guestbook</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="text">Your message</label>
        <div className="row">
          <input
            id="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={200}
            autoComplete="off"
          />
          <button disabled={sending || !text.trim()}>{sending ? 'Sending…' : 'Send'}</button>
        </div>
      </form>

      {error && <p role="alert">{error}</p>}
      {loading && <p>Loading messages…</p>}
      {!loading && !error && messages.length === 0 && <p>No messages yet. Write the first one.</p>}

      <ul>
        {messages.map((message) => (
          <li key={message.id}>{message.text}</li>
        ))}
      </ul>
    </main>
  )
}
