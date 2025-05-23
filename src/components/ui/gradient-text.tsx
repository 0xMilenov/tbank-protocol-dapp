export default function GradientText({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <span
      className={`from-royalblue/60 via-royalblue/80 to-royalblue/90 inline-block bg-gradient-to-r bg-clip-text font-bold text-transparent`}
    >
      {children}
    </span>
  )
}
