import { useState } from 'react'

export default function Faq({ items, heading = 'Questions' }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="faq">
      <h2 className="section__title" id="faq-heading">
        {heading}
      </h2>
      <div className="faq__list">
        {items.map((item, i) => {
          const id = `faq-panel-${i}`
          const expanded = open === i
          return (
            <div className="faq__item" key={item.q}>
              <h3 className="faq__q">
                <button
                  type="button"
                  className="faq__button"
                  aria-expanded={expanded}
                  aria-controls={id}
                  onClick={() => setOpen(expanded ? -1 : i)}
                >
                  {item.q}
                  <span aria-hidden="true">{expanded ? '–' : '+'}</span>
                </button>
              </h3>
              <div className={`faq__panel${expanded ? ' is-open' : ''}`} id={id}>
                <p>{item.a}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
