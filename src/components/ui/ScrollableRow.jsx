/** Horizontal, touch-friendly row for filters, tags and compact navigation chips. */
export default function ScrollableRow({ as: Component = 'div', className = '', children, label, ...props }) {
  return <Component className={['scrollable-row', className].filter(Boolean).join(' ')} aria-label={label} {...props}>{children}</Component>;
}
