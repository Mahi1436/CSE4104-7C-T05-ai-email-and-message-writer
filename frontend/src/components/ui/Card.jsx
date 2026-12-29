export default function Card({ as: Tag = 'div', padded = true, className = '', children, ...props }) {
  return (
    <Tag className={`rounded-2xl border border-line bg-white ${padded ? 'p-5 sm:p-6' : ''} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
