const TagFilter = ({ tags, activeTag, onSelect, allLabel }) => (
  <div className="tag-index">
    {[{ name: null }, ...tags].map(({ name, count }) => (
      <button
        key={name ?? 'all'}
        className="topic"
        aria-pressed={activeTag === name}
        onClick={() => onSelect(name)}
      >
        {name ?? allLabel}
        {count && <span className="tag-count">{count}</span>}
      </button>
    ))}
  </div>
)

export default TagFilter
