interface PlaceholderImageProps {
  label: string
  filename: string
  aspectRatio?: string
  className?: string
}

export default function PlaceholderImage({
  label,
  filename,
  aspectRatio = 'aspect-video',
  className = '',
}: PlaceholderImageProps) {
  return (
    <div
      className={`${aspectRatio} ${className} flex flex-col items-center justify-center bg-brand-ash border border-dashed border-brand-smoke/40 rounded-lg`}
    >
      <svg
        className="w-10 h-10 text-brand-smoke mb-3"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1}
          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
      <p className="font-body text-xs text-brand-smoke text-center px-4">{label}</p>
      <p className="font-body text-xs text-brand-smoke/50 mt-1">{filename}</p>
    </div>
  )
}
