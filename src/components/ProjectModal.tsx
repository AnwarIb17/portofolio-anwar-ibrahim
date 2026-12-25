import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'

export default function ProjectModal({
  project,
  categoryTitle,
  onClose,
}: {
  project: Project
  categoryTitle: string
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Tutup detail proyek"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <div className="modal-media">
          <img src={project.image} alt={project.imageAlt} />
          {project.placeholder && <span className="badge">Gambar placeholder</span>}
        </div>

        <div className="modal-body">
          <p className="modal-eyebrow">{categoryTitle}</p>
          <h2 id="modal-title">{project.title}</h2>

          {project.tags.length > 0 && (
            <ul className="tags" aria-label="Tag proyek">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          <div className="modal-text">
            {project.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="modal-links">
            <h3>Tautan proyek</h3>
            <div className="link-row">
              {project.links.map((link) =>
                link.url ? (
                  <a
                    key={link.label}
                    className="btn btn-primary"
                    href={link.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span key={link.label} className="btn btn-disabled" aria-disabled="true">
                    {link.label}: belum diisi
                  </span>
                ),
              )}
            </div>
            {project.placeholder && (
              <p className="modal-note">
                Proyek ini masih memakai data contoh. Teks, gambar, dan tautan bisa diganti di{' '}
                <code>src/data/projects.ts</code>.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
