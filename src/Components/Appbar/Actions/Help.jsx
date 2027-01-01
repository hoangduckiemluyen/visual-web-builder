import { CircleQuestionMark } from "lucide-react"
import { Button }             from "@vwb/Lib/Components/UI/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vwb/Lib/Components/UI/tooltip"

function Help() {

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Button variant="ghost" size="icon">
          <CircleQuestionMark />
        </Button>
      } />
        
      <TooltipContent side="bottom">
        <p>Help</p>
      </TooltipContent>
    </Tooltip>
  )
}

export default Help
