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
  return <SidebarSettings isMobile={false} />
}
