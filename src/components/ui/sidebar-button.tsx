import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type SidebarButtonProps = {
  onClick?: () => void
  children?: React.ReactNode
  icon: React.ReactNode
  selected?: boolean
  link?: string
}

export default function SidebarButton({
  onClick,
  children,
  icon,
  selected,
  link,
}: SidebarButtonProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <a
          onClick={onClick}
          href={link}
          className={`flex cursor-pointer items-center rounded-lg border-l border-r text-center transition-all duration-200  hover:border-opacity-100 lg:space-x-3 ${selected ? `border-lime-900 border-opacity-100 bg-gradient-to-l from-transparent via-lime-950 to-transparent hover:border-lime-700` : `border-transparent hover:text-lime-700`} p-2 lg:p-5`}
        >
          <div className="m-auto h-6 w-6 lg:absolute lg:m-0">
            <div className="hidden lg:inline">{icon}</div>
            <TooltipTrigger asChild>
              <div className="lg:hidden">{icon}</div>
            </TooltipTrigger>
          </div>
          <span className="hidden flex-1 text-center lg:inline">
            {children}
          </span>
        </a>
        <TooltipContent>{children}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
