import { Settings } from "lucide-react"
import { Button }   from "@vwb/Lib/Components/UI/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vwb/Lib/Components/UI/tooltip"

function AppSettings() {

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Button variant="ghost" size="icon">
          <Settings />
        </Button>
      } />
        
      <TooltipContent side="bottom">
        <p>Settings</p>
      </TooltipContent>
    </Tooltip>
    
  )
}

export default AppSettings
