// The search strip used in the hero of the home page.
export default function SearchBar() {
  return (
    <form
      className="flex w-full max-w-4xl flex-col gap-2 md:flex-row md:items-center"
      style={{ background: '#fff', padding: 8, borderRadius: 'var(--gd-radius-hero)', boxShadow: 'var(--gd-shadow-hover)' }}
    >
      <div className="gd-row" style={{ padding: '4px 12px', flex: '1 1 300px', minWidth: 0 }}>
        <span className="gd-icon" style={{ color: 'var(--gd-ink-muted)' }}>search</span>
        <input
          type="text"
          placeholder="Search places, temples, food..."
          style={{ border: 0, outline: 'none', width: '100%', minWidth: 0, fontSize: 14, color: 'var(--gd-ink)' }}
        />
      </div>

      <div className="gd-row" style={{ padding: '4px 12px' }}>
        <span className="gd-icon" style={{ color: 'var(--gd-ink-muted)' }}>location_on</span>
        <select style={{ border: 0, outline: 'none', background: 'transparent', fontSize: 14, fontWeight: 600 }}>
          <option>All Locations</option>
          <option>Cairo &amp; Giza</option>
          <option>Luxor &amp; Aswan</option>
          <option>Red Sea Coast</option>
          <option>Siwa &amp; Western Desert</option>
        </select>
      </div>

      <div className="gd-row" style={{ padding: '4px 12px' }}>
        <span className="gd-icon" style={{ color: 'var(--gd-ink-muted)' }}>calendar_month</span>
        <select style={{ border: 0, outline: 'none', background: 'transparent', fontSize: 14, fontWeight: 600 }}>
          <option>Any Time</option>
          <option>This Weekend</option>
          <option>Next 30 Days</option>
          <option>Winter Season</option>
        </select>
      </div>

      <button className="gd-btn gd-btn-primary" style={{ padding: '10px 24px' }}>
        Search <span className="gd-icon">arrow_forward</span>
      </button>
    </form>
  )
}
