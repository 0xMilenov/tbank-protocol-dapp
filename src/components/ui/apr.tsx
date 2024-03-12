export default function Apr({ children }: { children: React.ReactNode }) {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-green-500 via-green-200 to-green-400 bg-clip-text font-bold text-transparent`}
    >
      {children}%
    </span>
  )
}
