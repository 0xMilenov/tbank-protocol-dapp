type StatisticsCardProps = {
  onClick?: () => void
  children?: React.ReactNode
  title?: string | React.ReactNode
  className?: string
  description?: string
}

export default function StatisticsCard({
  onClick,
  children,
  title,
  className = "",
  description = "Track your stats in easiest way",
}: StatisticsCardProps) {
  return (
    <div
      className={`h-full grow ${className} rounded-lg p-px`}
      onClick={onClick}
    >
      <div
        className="gradient-bg flex h-full w-full flex-col justify-between
				rounded-lg border-[0.5px] border-[#3FEAC1] border-opacity-20 px-4"
      >
        {title && (
          <div className="px-3 pt-5 text-[#BAF7E9]">
            <div className="flex flex-col items-start justify-center">
              <div className="w-full flex-1 md:text-lg lg:text-xl">{title}</div>
              <p className="text-sm opacity-50">{description}</p>
            </div>
          </div>
        )}
        <div className="p-3 text-2xl">{children}</div>
      </div>
    </div>
  )
}
