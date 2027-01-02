import { CircleUserRound, 
  LogOut, 
  Info, 
  Settings, 
} from 'lucide-react'

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@vwb/Lib/Components/UI/tooltip'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@vwb/Lib/Components/UI/dropdown-menu'

import { Button }          from '@vwb/Lib/Components/UI/button'

function User() {

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger render={
          <DropdownMenuTrigger render={
            <Button variant='ghost' size='icon'>
              <CircleUserRound />
            </Button>
          } />
        } />
        <TooltipContent side='bottom'><p>User</p></TooltipContent>
      </Tooltip>
      <DropdownMenuContent className='w-fit'>
        <DropdownMenuGroup>
          <DropdownMenuLabel className='flex justify-center px-4'>Hoangduckiemluyen</DropdownMenuLabel>
          {/* <DropdownMenuItem className='flex align-middle justify-between gap-4'><p>Hoangduckiemluyen</p><CircleUserRound/></DropdownMenuItem> */}
          <DropdownMenuItem className='flex align-middle justify-between'><p>Profile</p><Info/></DropdownMenuItem>
          <DropdownMenuItem className='flex align-middle justify-between'><p>Settings</p><Settings/></DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem className='flex align-middle justify-between'><p className='text-red-500 '>Sign out</p><LogOut className='text-red-500' /></DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
} 

export default User
