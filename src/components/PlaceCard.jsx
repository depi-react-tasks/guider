// One destination / hidden-gem card, built from the design system card classes.
export default function PlaceCard({ place }) {
  return (
    <article className="gd-card">
      <div className="relative">
        <img src={place.image} alt={place.name} className="gd-card-img" />
        {place.badge && (
          <span className="gd-badge absolute left-3 top-3">{place.badge}</span>
        )}
        <button className="gd-icon-btn absolute right-2 top-2" aria-label="Save" style={{ background: 'rgba(255,255,255,.9)' }}>
          <span className="gd-icon">favorite</span>
        </button>
      </div>

      <div className="gd-card-body">
        <h3 className="gd-h3">{place.name}</h3>
        <div className="gd-row gd-mt-2" style={{ justifyContent: 'space-between' }}>
          <span className="gd-text-muted gd-row" style={{ gap: 4 }}>
            <span className="gd-icon" style={{ fontSize: 14 }}>location_on</span>
            {place.city}
          </span>
          <span className="gd-rating gd-row" style={{ gap: 4 }}>
            <span className="gd-icon gd-star" style={{ fontSize: 14 }}>star</span>
            {place.rating}
            <span className="gd-text-muted">({place.reviews || '4k'})</span>
          </span>
        </div>

        <div className="gd-card-footer">
          <span className="gd-price">{place.price}</span>
          <button className="gd-btn gd-btn-outline" style={{ padding: '6px 12px', fontSize: 12 }}>
            <span className="gd-icon" style={{ fontSize: 14 }}>add</span> Add to AI Trip
          </button>
        </div>
      </div>
    </article>
  )
}
