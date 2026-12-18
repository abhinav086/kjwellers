import { Link } from 'react-router-dom'
import Icon from './Icon'
import { CATEGORIES, countInCategory } from '../data/products'
import { img } from '../lib/asset'
import './CategoryTiles.css'

/* Mixed-size editorial tiles. Sizing is driven by source order in CATEGORIES,
   so reordering that array reflows the block. */
export default function CategoryTiles() {
  return (
    <ul className="cats">
      {CATEGORIES.map((category, i) => (
        <li key={category.id} data-reveal style={{ '--d': `${Math.min(i, 5) * 70}ms` }}>
          <Link className="cat" to={`/collections?cat=${category.id}`}>
            <img
              src={img(category.image)}
              alt={category.alt}
              width="900"
              height="1200"
              loading="lazy"
              decoding="async"
            />
            <span className="cat__in">
              <span className="cat__count">{countInCategory(category.id)} pieces</span>
              <span className="cat__name">{category.label}</span>
              <span className="cat__go">
                Explore
                <Icon name="upRight" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
