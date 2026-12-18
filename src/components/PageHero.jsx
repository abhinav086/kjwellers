import { Link } from 'react-router-dom'
import './PageHero.css'

/* The interior-page header: breadcrumb, h1 and an optional standfirst. */
export default function PageHero({ label, title, lead, crumbs = [], dark = false, children }) {
  return (
    <section className={`phero${dark ? ' phero--dark band-dark' : ''}`}>
      <div className="wrap phero__in">
        {crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb">
            <ol className="crumbs">
              <li>
                <Link to="/">Home</Link>
              </li>
              {crumbs.map((crumb, i) => (
                <li key={crumb.label}>
                  {crumb.to && i < crumbs.length - 1 ? (
                    <Link to={crumb.to}>{crumb.label}</Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {label ? <p className={`micro${dark ? ' micro--pale' : ''}`}>{label}</p> : null}
        <h1 className="h1">{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {children}
      </div>
    </section>
  )
}
