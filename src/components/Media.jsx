import { useState } from 'react'

// Project screenshot. Tries the local file, then the live site's preview image,
// and finally shows a titled cover so a missing image never looks broken.
export default function Media({ p }) {
  const [src, setSrc] = useState(p.image || p.fallback)

  if (!src) {
    return (
      <div className={`media cover ${p.tone}`} aria-hidden="true">
        <span>{p.title}</span>
      </div>
    )
  }

  return (
    <div className="media">
      <img
        src={src}
        alt={`${p.name} screenshot`}
        loading="lazy"
        onError={() => setSrc(p.fallback && src !== p.fallback ? p.fallback : '')}
      />
    </div>
  )
}
