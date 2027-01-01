import { Sun, Moon }                 from "lucide-react"
import { Field, FieldLabel }     from "@vwb/Lib/Components/UI/field"
import { ThemeSwitch as Switch } from "@vwb/Lib/Components/UI/theme-switch"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vwb/Lib/Components/UI/tooltip"

function ThemeSwitch() {

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Field orientation="horizontal" data-disabled className="w-fit">
          <Switch id="switch-disabled-unchecked"
            checkedIcon={<Moon/>}
            uncheckedIcon={<Sun/>}
           />
        </Field>
      } />
      <TooltipContent side="bottom">
        <p>Theme</p>
      </TooltipContent>
    </Tooltip>
    
  )
}

export default ThemeSwitch
