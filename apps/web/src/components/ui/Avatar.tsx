'use client'

interface AvatarProps {
  name: string
  size?: 'sm' | 'md' | 'lg'
  src?: string
  className?: string
}

export default function Avatar({ name, size = 'md', src, className = '' }: AvatarProps) {
  const sizes = {
    sm: 'w-8 h-8 text-body-sm',
    md: 'w-10 h-10 text-body',
    lg: 'w-12 h-12 text-h3',
  }

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`${sizes[size]} rounded-full bg-sage-tint text-sage-deep flex items-center justify-center font-medium ${className}`}
    >
      {initials}
    </div>
  )
}

