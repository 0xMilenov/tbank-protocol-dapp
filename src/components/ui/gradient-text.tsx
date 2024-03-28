export default function GradientText({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-taolime/60 via-taolime/80 to-taolime/90 bg-clip-text font-bold text-transparent`}
    >
      {children}
    </span>
  )
}
