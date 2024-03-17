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
    <div
      className={`h-full grow ${className} rounded-lg bg-gradient-to-tr from-taolime to-transparent p-px`}
      onClick={onClick}
    >
      <div className="flex h-full flex-col justify-between rounded-lg bg-deepblue shadow-2xl">
        {title && (
          <div className="p-3 font-semibold text-taolime">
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
