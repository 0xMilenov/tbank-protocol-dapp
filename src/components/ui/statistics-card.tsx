type StatisticsCardProps = {
  onClick?: () => void
  children?: React.ReactNode
  title?: string | React.ReactNode
  className?: string
}

export default function StatisticsCard({
  onClick,
  children,
  title,
  className = "",
}: StatisticsCardProps) {
  return (
    <div className={`h-full grow ${className}`} onClick={onClick}>
      <div className="flex h-full flex-col justify-between rounded-lg border border-lime-700/10 border-opacity-100 bg-gradient-to-bl from-secondary via-lime-500/10 to-secondary transition-all duration-200 ease-out hover:border-lime-700">
        {title && (
          <div className="p-3 font-semibold">
            <div className="flex items-center justify-center text-pretty">
              <div className="md:text-md flex-1 lg:text-lg">{title}</div>
            </div>
          </div>
        )}
        <div className="p-3 text-2xl">{children}</div>
      </div>
    </div>
  )
}
