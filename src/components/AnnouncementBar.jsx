import GoldRateStrip from './GoldRateStrip'
import './AnnouncementBar.css'

const CLAIMS = [
  'BIS Hallmarked 916 Gold',
  'Certified Diamonds',
  'Free Insured Shipping Across India',
]

export default function AnnouncementBar() {
  return (
    <div className="announce">
      <div className="wrap announce__in">
        <ul className="announce__claims">
          {CLAIMS.map((claim) => (
            <li key={claim}>{claim}</li>
          ))}
        </ul>
        <GoldRateStrip />
      </div>
    </div>
  )
}
