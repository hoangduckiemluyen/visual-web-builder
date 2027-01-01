import { Maximize } from "lucide-react"
import { Button }   from "@vwb/Lib/Components/UI/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vwb/Lib/Components/UI/tooltip"

function Fullscreen() {

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Button variant="ghost" size="icon">
          <Maximize />
        </Button>
      } />
        
      <TooltipContent side="bottom">
        <p>Fullscreen</p>
      </TooltipContent>
    </Tooltip>
    
  )
}

export default Fullscreen
