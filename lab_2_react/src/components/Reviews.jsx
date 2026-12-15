import { useEffect, useState } from 'react'
import Section from './Section'

const VARIANT = 14

function Reviews() {
  const [comments, setComments] = useState([])
  const [status, setStatus] = useState('loading')

  // Порожній масив залежностей: запит виконується після першого рендеру
  useEffect(() => {
    async function loadComments() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`,
        )
        if (!response.ok) {
          throw new Error(`Код відповіді: ${response.status}`)
        }
        setComments(await response.json())
        setStatus('ready')
      } catch (error) {
        console.error(error)
        setStatus('error')
      }
    }

    loadComments()
  }, [])

  return (
    <Section title="Коментарі роботодавців">
      {status === 'loading' && <p>Завантаження...</p>}
      {status === 'error' && <p>Не вдалося завантажити коментарі.</p>}
      <div className="space-y-4">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-lg border-l-4 border-indigo-500 bg-slate-50 p-4 dark:bg-slate-900"
          >
            <h3 className="font-semibold">{comment.name}</h3>
            <p className="my-2 text-slate-600 dark:text-slate-300">{comment.body}</p>
            <small className="text-slate-500 dark:text-slate-400">{comment.email}</small>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default Reviews
