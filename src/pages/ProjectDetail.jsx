import { useParams } from 'react-router-dom'

// Placeholder — we build this out properly in a later step.
// useParams() reads the :id segment out of the URL (/projects/7 -> id === "7").
export default function ProjectDetail() {
  const { id } = useParams()

  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight text-ink-900">
        Project Detail
      </h1>
      <p className="mt-3 text-ink-500">
        This page is a stub for now. URL id: <code>{id}</code>
      </p>
    </div>
  )
}
