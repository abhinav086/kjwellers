import { useId, useState } from 'react'
import Icon from './Icon'
import './Accordion.css'

/* Buttons with aria-expanded and a genuinely hidden panel — no height hacks,
   so a screen reader and Ctrl+F agree about what is on the page. */
export default function Accordion({ items, allowMultiple = true, defaultOpen = [] }) {
  const baseId = useId()
  const [open, setOpen] = useState(() => new Set(defaultOpen))

  function toggle(id) {
    setOpen((current) => {
      const next = new Set(allowMultiple ? current : [])
      if (current.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="acc">
      {items.map((item) => {
        const expanded = open.has(item.id)
        const panelId = `${baseId}-${item.id}`
        return (
          <div className="acc__item" key={item.id}>
            <h3 className="acc__h">
              <button
                type="button"
                className="acc__btn"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                {item.title}
                <Icon name={expanded ? 'close' : 'plus'} />
              </button>
            </h3>
            <div className="acc__panel" id={panelId} hidden={!expanded}>
              {item.body.map((paragraph, i) => (
                <p key={`${item.id}-p${i}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
