// The icon name lives in a data attribute and is drawn by CSS (::before), not written as text.
// As text, names like "local_shipping" were being read by crawlers and AI tools as page content.
// New icons must also be added to src/lib/iconNames.js.
export const Icon = ({ name, className = '', ...rest }) => (
  <span aria-hidden="true" translate="no" data-icon={name} className={`material-symbols-outlined ${className}`} {...rest} />
);
export default Icon;
