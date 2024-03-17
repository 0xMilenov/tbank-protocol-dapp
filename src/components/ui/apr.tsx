export default function Apr({ children }: { children: React.ReactNode }) {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-taolime via-taolime/90 bg-clip-text font-bold text-transparent`}
    >
      {children}%
    </span>
  )
}
