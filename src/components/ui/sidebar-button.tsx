import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type SidebarButtonProps = {
  onClick?: () => void
  children?: React.ReactNode
  selected?: boolean
  link?: string
}

export default function SidebarButton({
  onClick,
  children,
  selected,
  link,
}: SidebarButtonProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <a
          onClick={onClick}
          href={link}
          className={`flex cursor-pointer items-center rounded-lg p-2 text-center 
					text-[#BAF7E9] transition-all duration-200 md:px-2 lg:space-x-3
					 lg:px-4`}
        >
          <span className="flex-1 text-center">{children}</span>
        </a>
      </Tooltip>
    </TooltipProvider>
  )
}
