import Box         from '@mui/material/Box'
import ThemeSelect from '@vwb/Components/ThemeSelect'
import User        from './User'
import Search      from './Search'
import Help        from './Help'

function Actions () {

  return (
    <Box sx = {{
      display: 'flex',
      alignItems: 'center',
      gap: 1
    }}>

      <Search />
      <Help />
      <ThemeSelect />
      <User />
    </Box>
  )
}

export default Actions