/* The headline rates, at a glance, in the announcement bar. Three figures only
   — the full board is on the home page. Renders nothing if the API is down. */
import useRates from '../hooks/useRates'
import { formatRupees, unitLabel } from '../lib/format'
import './GoldRateStrip.css'

export default function GoldRateStrip() {
  const { rates, status } = useRates()

  if (status !== 'ready' || !rates) return null

  const items = [
    { id: 'g22', label: '22K', value: rates.jewellery?.gold_22ct, unit: rates.jewellery?.gold_unit },
    {
      id: 'g24',
      label: '24K 999',
      value: rates.bullion?.gold_24ct_999,
      unit: rates.bullion?.gold_unit,
    },
    {
      id: 'ag',
      label: 'Silver 999',
      value: rates.bullion?.silver_999,
      unit: rates.bullion?.silver_unit,
    },
  ].filter((item) => typeof item.value === 'number')

  if (!items.length) return null

  return (
    <div className="rates">
      <p className="rates__label">
        Rate today
        <span className="rates__date">{rates.date}</span>
      </p>
      <ul className="rates__list">
        {items.map((item) => (
          <li className="rates__item" key={item.id}>
            <span className="rates__k">{item.label}</span>
            <span className="rates__v">{formatRupees(item.value)}</span>
            <span className="rates__u">{unitLabel(item.unit)}</span>
          </li>
        ))}
      </ul>
      <p className="rates__note">Indicative only — the counter rate on the day is final.</p>
    </div>
  )
}
