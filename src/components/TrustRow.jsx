import Icon from './Icon'
import './TrustRow.css'

const ITEMS = [
  {
    icon: 'hallmark',
    title: 'BIS Hallmark 916',
    text: 'Every gold piece carries the six-digit HUID. Purity is never a conversation.',
  },
  {
    icon: 'diamond',
    title: 'Certified diamonds',
    text: 'IGI or GIA certificate with each stone, handed over with the invoice.',
  },
  {
    icon: 'exchange',
    title: 'Lifetime exchange',
    text: 'Exchange any piece we made against its gold weight, for as long as you own it.',
  },
  {
    icon: 'truck',
    title: 'Insured delivery',
    text: 'Free insured dispatch anywhere in India once an enquiry becomes an order.',
  },
]

export default function TrustRow() {
  return (
    <section className="trust" aria-label="Why buy from us">
      <div className="wrap">
        <ul className="trust__grid">
          {ITEMS.map((item) => (
            <li className="trust__item" key={item.title}>
              <Icon name={item.icon} />
              <span>
                <b>{item.title}</b>
                <span>{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
