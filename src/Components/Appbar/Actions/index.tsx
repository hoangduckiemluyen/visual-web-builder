import Box          from '@mui/material/Box'
import ThemeSelect  from '@vwb/Components/ThemeSelect'
import User         from './User'
import Search       from './Search'
import Help         from './Help'
import Notification from './Notification'
import Scale        from './Scale'

function Actions () {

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

export default Actions
