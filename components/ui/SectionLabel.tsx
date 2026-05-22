interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export default function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <span
      className={`inline-block font-body text-xs uppercase tracking-[0.3em] text-brand-orange mb-4 ${className}`}
    >
      {children}
    </span>
  )
}
