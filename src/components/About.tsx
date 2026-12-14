import { useI18n } from '../i18n'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function About() {
  const { t } = useI18n()
  const { about, publication } = t
  return (
    <Section id="about" label="About" heading={t.ui.headings.about}>
      <Reveal>
        <ul className="flex flex-col gap-1.5 border-b border-line pb-8 sm:flex-row sm:gap-8 sm:pb-9">
          {about.meta.map((m) => (
            <li key={m} className="text-sm text-ink-2">
              {m}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <article className="mt-8 max-w-[46rem] border-l-2 border-accent/40 bg-accent-soft/45 p-5 sm:p-6">
          <p className="text-xs tracking-wide text-accent">{publication.heading} · {publication.status}</p>
          <h3 className="mt-3 text-lg font-medium leading-snug text-ink sm:text-xl">
            <a href={publication.href} target="_blank" rel="noreferrer noopener" className="hover:text-accent hover:underline">
              {publication.title} <span aria-hidden="true">↗</span>
            </a>
          </h3>
          <p className="mt-2 text-xs text-ink-2">{publication.authors}</p>
          <p className="mt-4 text-sm text-ink-2">{publication.summary}</p>
          <p className="mt-2 text-sm font-medium text-ink">{publication.contribution}</p>
        </article>
      </Reveal>

      <div className="mt-10 max-w-[46rem] space-y-7">
        {about.paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <p
              className={
                i === 0
                  ? 'text-[1.125rem] text-ink sm:text-[1.25rem] sm:leading-[1.8]'
                  : 'text-[0.9375rem] text-ink-2 sm:text-base'
              }
            >
              {p}
            </p>
          </Reveal>
        ))}
      </div>

    </Section>
  )
}
