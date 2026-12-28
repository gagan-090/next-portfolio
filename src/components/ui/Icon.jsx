import { ICONS } from '@/lib/iconNames';

// Icons are single characters from a small self-hosted font, drawn by CSS (::before). Writing icon names
// as text made crawlers and AI tools read "local_shipping" as page content.
// To add an icon, see scripts/build-icons.py.
export const Icon = ({ name, className = '', ...rest }) => (
  <span aria-hidden="true" data-icon={ICONS[name] || ''} className={`material-symbols-outlined ${className}`} {...rest} />
);
export default Icon;
