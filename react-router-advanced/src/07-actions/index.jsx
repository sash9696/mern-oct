import { Form, data, useActionData, useLoaderData, useNavigation } from 'react-router'
import { RouteProblem, wait } from '../shared.jsx'

// This teaching store resets on full reload.
const notes = [{ id: 'first-note', text: 'Read the route action.' }]

function notesLoader() {
  console.info('[notes loader] reading', notes.length, 'notes')
  return [...notes]
}

async function addNote({ request }) {
  const fields = await request.formData()
  const text = String(fields.get('note') ?? '').trim()
  if (!text || text.length > 80) {
    console.info('[notes action] rejected invalid input')
    return data({ error: 'Enter a note between 1 and 80 characters.' }, { status: 400 })
  }

  await wait(500, request.signal)
  notes.push({ id: crypto.randomUUID(), text })
  console.info('[notes action] saved', text)
  // A successful action automatically revalidates the matched loader.
  return { saved: true }
}

function Notes() {
  const items = useLoaderData()
  const result = useActionData()
  const busy = useNavigation().state !== 'idle'

  return (
    <>
      <h1>Actions</h1>
      <Form method="post">
        <label>Note <input name="note" maxLength={80} /></label>
        <button disabled={busy}>{busy ? 'Saving…' : 'Add note'}</button>
      </Form>
      {result?.error && <p role="alert">{result.error}</p>}
      {result?.saved && !busy && <p role="status">Note saved.</p>}
      <ul>{items.map(({ id, text }) => <li key={id}>{text}</li>)}</ul>
    </>
  )
}

export const routes = [{
  path: '/',
  loader: notesLoader,
  action: addNote,
  Component: Notes,
  ErrorBoundary: RouteProblem,
  HydrateFallback: () => <p role="status">Loading notes…</p>,
}]
