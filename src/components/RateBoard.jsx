/* The shop's rate board on the home page: what the counter would chalk up each
   morning. Fed by the backend API; renders nothing at all if it is unreachable. */
import { Link } from 'react-router-dom'
import useRates from '../hooks/useRates'
import { formatRupees, unitLabel } from '../lib/format'
import './RateBoard.css'

const ROWS = {
  jewellery: [
    { key: 'gold_22ct', label: '22ct gold', unit: 'gold_unit' },
    { key: 'gold_18ct', label: '18ct gold', unit: 'gold_unit' },
    { key: 'gold_14ct', label: '14ct gold', unit: 'gold_unit' },
    { key: 'return_gold', label: 'Return gold', unit: 'gold_unit' },
    { key: 'silver', label: 'Silver', unit: 'silver_unit' },
  ],
  bullion: [
    { key: 'gold_24ct_999', label: '24ct gold · 999', unit: 'gold_unit' },
    { key: 'gold_24ct_995', label: '24ct gold · 995', unit: 'gold_unit' },
    { key: 'silver_999', label: 'Silver · 999', unit: 'silver_unit' },
  ],
}

function Column({ title, group, rows }) {
  if (!group) return null
  return (
    <div className="rboard__col">
      <h3 className="rboard__ch">{title}</h3>
      <dl className="rboard__list">
        {rows.map((row) => (
          <div className="rboard__row" key={row.key}>
            <dt>{row.label}</dt>
            <dd>
              <span className="rboard__v">{formatRupees(group[row.key])}</span>
              <span className="rboard__u">{unitLabel(group[row.unit])}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function RateBoard() {
  const { rates, status } = useRates()

  /* Nothing to show, and nothing broken to look at. */
  if (status !== 'ready' || !rates) return null

  return (
    <section className="section rboard band-dark" aria-labelledby="rboard-h">
      <div className="wrap">
        <div className="rboard__head">
          <div>
            <p className="micro rboard__eyebrow">Rate today</p>
            <h2 className="h3 rboard__h" id="rboard-h">
              {rates.date}
            </h2>
          </div>
          <p className="rboard__note">
            Indicative. The counter rate on the day is final, and the making charge is written
            on your estimate before you agree to it.
          </p>
        </div>

        <div className="rboard__cols">
          <Column title="Jewellery" group={rates.jewellery} rows={ROWS.jewellery} />
          <Column title="Bullion" group={rates.bullion} rows={ROWS.bullion} />
        </div>

        <p className="rboard__cta">
          <Link className="btn btn--outlineDark" to="/collections">
            See the collection
          </Link>
        </p>
      </div>
    </section>
  )
}
