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
    <div className="text-[13px] text-muted space-y-2 py-1">
      {title && <p className="font-medium">{title}</p>}
      <ul className="space-y-1">
        {headings.map((h) => (
          <li
            key={h.id}
            style={{ paddingLeft: `${Math.max(0, h.level - 2) * 12}px` }}
            className="leading-6"
          >
            <a
              className="text-muted hover:text-accent"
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
