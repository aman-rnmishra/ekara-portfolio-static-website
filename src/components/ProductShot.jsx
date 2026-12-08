import { useState } from 'react'

export default function ProductShot({
  src = '/screens/dashboard.webp',
  alt = 'Ekara FI dashboard showing revenue, cash, burn, runway and Financial Score for a demo company',
  variant = 'browser',
  width = 960,
  height = 600,
  priority = false,
}) {
  const [missing, setMissing] = useState(false)
  const isPhone = variant === 'phone'

  return (
    <figure className={`product-shot ${isPhone ? 'product-shot--phone' : 'product-shot--browser'}`}>
      {!isPhone && (
        <div className="product-shot__chrome" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      {missing ? (
        <div className="product-shot__placeholder" style={{ aspectRatio: `${width} / ${height}` }}>
          <span>Product screen</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setMissing(true)}
        />
      )}
      <figcaption className="product-shot__caption">Illustrative demo data</figcaption>
    </figure>
  )
}
