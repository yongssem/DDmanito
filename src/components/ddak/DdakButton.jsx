// native disabled 대신 시각적 비활성(aria-disabled + 클릭 차단) — framer-motion 충돌 방지 규칙
export default function DdakButton({ children, onClick, variant = 'primary', className = '', disabled = false, ...rest }) {
  return (
    <button type="button" aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : undefined} {...rest}
      onClick={disabled ? undefined : onClick}
      className={`ink-button ${variant === 'primary' ? 'ink-primary' : 'ink-secondary'} ${disabled ? 'opacity-50 pointer-events-none' : ''} ${className}`}>
      {children}
    </button>
  )
}
