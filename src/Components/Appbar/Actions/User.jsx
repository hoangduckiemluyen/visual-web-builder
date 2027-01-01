import { CircleUserRound } from "lucide-react"
import { Button }          from "@vwb/Lib/Components/UI/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vwb/Lib/Components/UI/tooltip"

function User() {

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Button variant="ghost" size="icon">
          <CircleUserRound />
        </Button>
      } />
        
      <TooltipContent side="bottom">
        <p>User</p>
      </TooltipContent>
    </Tooltip>
  )
} 

export default User
