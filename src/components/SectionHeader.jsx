import { Link } from 'react-router-dom'

// Section title row: icon + title + subtitle on the left, "View All" on the right.
export default function SectionHeader({ icon, title, subtitle, to = '/' }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="gd-h2 gd-row" style={{ gap: 8 }}>
          <span className="gd-icon" style={{ color: 'var(--gd-primary)' }}>{icon}</span>
          {title}
        </h2>
        {subtitle && <p className="gd-text-soft mt-1">{subtitle}</p>}
      </div>
      <Link to={to} className="gd-btn gd-btn-outline" style={{ padding: '6px 14px', fontSize: 13 }}>
        View All <span className="gd-icon" style={{ fontSize: 16 }}>arrow_forward</span>
      </Link>
    </div>
  )
}
