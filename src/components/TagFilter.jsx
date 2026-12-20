const TagFilter = ({ tags, activeTag, onSelect, allLabel }) => (
  <div className="flex flex-wrap gap-2">
    {[{ name: null }, ...tags].map(({ name, count }) => (
      <button
        key={name ?? 'all'}
        className="topic"
        aria-pressed={activeTag === name}
        onClick={() => onSelect(name)}
      >
        {name ?? allLabel}
        {count && <span className="text-xs ml-1">{count}</span>}
      </button>
    ))}
  </div>
)

export default TagFilter
