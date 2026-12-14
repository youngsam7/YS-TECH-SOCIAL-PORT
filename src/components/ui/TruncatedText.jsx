/** Clamp long text to a chosen number of lines and append an ellipsis. */
export default function TruncatedText({ as: Component = 'span', lines = 1, className = '', children, ...props }) {
  return <Component className={['text-clamp', className].filter(Boolean).join(' ')} style={{ '--text-clamp-lines': lines }} {...props}>{children}</Component>;
}
