// CM monogram: a solid block with the letters cut out, so it takes the text colour
// (currentColor) and reads on light and dark backgrounds alike.
export const LOGO_PATH = 'M0 0H885V730H0Z M73 123H393V251H195V479H393V607H73Z M429 123H469L621 288L773 123H813V607H709V391L621 493L533 391V607H429Z';

export default function Logo({ className = '', title = 'Clarence Meneses' }) {
  return (
    <svg viewBox="0 0 885 730" className={className} role="img" aria-label={title} fill="currentColor">
      <path fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}
