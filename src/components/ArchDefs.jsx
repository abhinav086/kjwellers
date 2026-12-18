/* The pointed-arch clip path used by .arch image frames. Rendered once, at the
   top of the app, because clip-path: url(#id) resolves within the document. */
export default function ArchDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
      <defs>
        <clipPath id="kj-arch" clipPathUnits="objectBoundingBox">
          <path d="M0,1 V0.42 C0.02,0.19 0.24,0.03 0.5,0 C0.76,0.03 0.98,0.19 1,0.42 V1 Z" />
        </clipPath>
      </defs>
    </svg>
  )
}
