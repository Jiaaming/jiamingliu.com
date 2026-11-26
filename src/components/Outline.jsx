const Outline = ({ headings, title = 'Outline' }) => {
  if (!headings.length) return null

  const handleClick = (event, id) => {
    event.preventDefault()

    window.history.replaceState(window.history.state, '', `#${encodeURIComponent(id)}`)

    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="text-sm text-ink space-y-2">
      <p className="uppercase tracking-[0.18em] text-xs text-ink">{title}</p>
      <ul className="space-y-1">
        {headings.map((h) => (
          <li
            key={h.id}
            style={{ paddingLeft: `${(h.level - 1) * 12}px` }}
            className="leading-6 text-ink"
          >
            <a
              className="text-accent hover:underline cursor-pointer"
              href={`#${h.id}`}
              onClick={(e) => handleClick(e, h.id)}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Outline
