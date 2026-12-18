import { img } from '../lib/asset'
import './SplitBlock.css'

/* Image + copy, offset rather than evenly halved. `arch` clips the image into
   a pointed arch; `tag` prints a small espresso caption over its corner. */
export default function SplitBlock({
  image,
  alt,
  width = 900,
  height = 1200,
  arch = false,
  flip = false,
  tag,
  children,
  id,
}) {
  return (
    <div className={`split${flip ? ' split--flip' : ''}`} id={id}>
      <div className="split__media" data-reveal>
        <img
          className={arch ? 'arch' : undefined}
          src={img(image)}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
        {tag ? <p className="split__tag">{tag}</p> : null}
      </div>
      <div className="split__body" data-reveal>
        {children}
      </div>
    </div>
  )
}
