export default function Apr({ children }: { children: React.ReactNode }) {
  return (
    <span
      className={`from-royalblue via-royalblue/90 inline-block bg-gradient-to-r bg-clip-text font-bold text-transparent`}
    >
      {children}%
    </span>
  )
}
