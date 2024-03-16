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
          className={`flex cursor-pointer items-center rounded-full border-l border-r text-center transition-all duration-200 hover:border-opacity-100 md:px-2  lg:space-x-3 lg:px-4 ${selected ? `bg-taolime text-deepblue` : `border-transparent hover:text-taolime`} p-2`}
        >
          <span className="flex-1 text-center">{children}</span>
        </a>
      </Tooltip>
    </TooltipProvider>
  )
}
