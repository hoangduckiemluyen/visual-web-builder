import Box          from '@mui/material/Box'
import ThemeSelect  from '@vwb/Components/ThemeSelect/ThemeSelect'
import User         from './Actions/User'
import Search       from './Actions/Search'
import Help         from './Actions/Help'
import Notification from './Actions/Notification'
import Scale        from './Actions/Scale'
import { TextField } from '@mui/material'

function ListActions () {

  return (
    <Box sx = {{
      display: 'flex',
      alignItems: 'center',
      gap: 1
    }}>

      <Search />
      <Scale />
      <ThemeSelect />
      <Help />
      <Notification />
      <User />
    </Box>
  )
}

export default ListActions
