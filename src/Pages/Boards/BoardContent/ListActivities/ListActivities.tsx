import Box        from '@mui/material/Box'
import Structure  from './Activities/Structure'
import Tools      from './Activities/Tools'
import Properties from './Activities/Properties'
import Settings   from './Activities/Settings'

function ListActivities () {

  return (
    <Box sx={{
      height        : '100%',
      paddingY      : '10px',
      width         : 'fit-content',
      display       : 'flex',
      flexDirection : 'column',
      align         : 'center',
      justifyContent: 'flex-start',
      borderRight   : `1px solid var(--mui-palette-primary-main)`,
      gap           : 2
    }}>
      <Structure />
      <Tools />
      <Properties />
      <Settings />
    </Box>
  )
}

export default ListActivities
