import { CopyButton } from '../components/CopyButton'
import { xqcAdvanced, type XqcSection } from '../lib/xqc'

type AdvancedPage = (typeof xqcAdvanced)[number]
type Prompt = NonNullable<XqcSection['prompts']>[number]

export function PromptBox({ label, text, note }: Prompt) {
  return (
    <section className="bg-[#141311] rounded-sm border border-[var(--border)] text-[#f8f4ed] px-4 py-4 sm:px-6 sm:py-5 mt-6">
      <div className="flex justify-between items-center gap-2 mb-3">
        <h3 className="text-sm font-medium"><span className="text-[#ff8654] mr-2">▪</span>{label}</h3>
        <CopyButton key={text} text={text} className="shrink-0" />
      </div>
      <p className="whitespace-pre-line"><span aria-hidden="true" className="text-[#ff8654] font-mono-code mr-2">&gt;</span>{text}</p>
      {note && <p className="mt-3 pt-3 border-t border-white/20 text-sm text-[#c7c2bb]">{note}</p>}
    </section>
  )
}

function ReadingTable({ rows, title }: { rows: string[][]; title: string }) {
  const [columns, ...entries] = rows
  const numbered = columns[0] === '#'
  return (
    <table aria-label={title} className="block sm:table w-full text-[.94em] leading-relaxed my-5 [overflow-wrap:break-word]">
      <thead className="sr-only sm:not-sr-only bg-[var(--surface-2)]">
        <tr>{columns.map(c => <th key={c} scope="col" className="text-left px-3 py-2 font-semibold whitespace-nowrap">{c}</th>)}</tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {entries.map((row, i) => (
          <tr key={i} className="block sm:table-row border-b border-[var(--border)] py-3 align-top">
            {row.map((cell, j) => (
              <td key={j} className={`block sm:table-cell py-0.5 sm:p-3 first:font-semibold first:text-[var(--ink)] whitespace-pre-line ${
                numbered && j === 0 ? 'sm:w-12 sm:whitespace-nowrap font-mono-code' :
                numbered && j === 1 ? 'sm:w-1/4' : ''
              }`}>
                {j > 0 && <span className="sm:hidden text-xs text-[var(--muted)] mr-2">{columns[j]}</span>}
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function AdvancedReader({ page }: { page: AdvancedPage }) {
  const [title, subtitle] = page.title.split('：')
  return (
    <div className="[overflow-wrap:anywhere]">
      <header className="pt-8 pb-6">
        <div className="flex items-center gap-4">
          <span className="text-[var(--accent)] text-5xl sm:text-6xl font-extralight tracking-tight">{page.number}</span>
          <span className="text-xs font-mono-code text-[var(--muted)]">第二部 · 进阶篇</span>
        </div>
        <h1 className="font-serif-book text-3xl sm:text-4xl text-[var(--ink)] font-bold leading-snug mt-5 text-balance">
          {title}{subtitle && <>：<wbr />{subtitle}</>}
        </h1>
        {page.lead && <p className="mt-4">{page.lead}</p>}
        <nav aria-label="本章目录" className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm text-[var(--accent)]">
          {page.sections.map(({heading}, i) => (
            <button key={heading} className="underline underline-offset-4 decoration-current/40 hover:decoration-current cursor-pointer"
              onClick={() => document.getElementById('xqc-section-' + i)?.scrollIntoView({ block: 'start' })}>
              {heading}
            </button>
          ))}
        </nav>
      </header>
      {page.sections.map((section, i) => (
        <section key={section.heading} id={'xqc-section-' + i} className="scroll-mt-20 border-t border-[var(--border-strong)] py-6">
          <h2 className={'font-bold text-xl mb-4 ' + (section.heading === '注意' ? 'text-[var(--accent)]' : 'text-[var(--ink)]')}>{section.heading}</h2>
          {section.paragraphs?.map(text => <p key={text} className="mt-3">{text}</p>)}
          {section.table && <ReadingTable rows={section.table} title={section.heading} />}
          {section.quote && (
            <blockquote className="mt-4 border-l-2 border-[var(--accent)] pl-5">
              <p className="text-[.96em]">{section.quote[0]}</p>
              {section.quote[1] && <footer className="mt-2 text-xs text-[var(--muted)]">{section.quote[1]}</footer>}
            </blockquote>
          )}
          {section.prompts?.map(prompt => <PromptBox key={prompt.label} {...prompt} />)}
          {section.closing?.map(text => <p key={text} className="mt-4">{text}</p>)}
        </section>
      ))}
    </div>
  )
}
