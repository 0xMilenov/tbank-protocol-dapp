import {
  Activity,
  BarChartBig,
  Database,
  FileText,
  LineChart,
  Users,
  Vault,
} from "lucide-react"

import SidebarButton from "../ui/sidebar-button"
import SidebarSettings from "./sidebar-settings"

export default function SidebarDesktop() {
  return (
    <div className="hidden min-h-full border-r bg-black bg-opacity-30 transition-all duration-200 ease-out md:block md:w-32 lg:w-64">
      <div className="mt-5 p-4">
        <div className="flex w-full flex-col items-center items-stretch space-y-3">
          <SidebarSettings isMobile={false} />
        </div>
      </div>
    </div>
  )
}
