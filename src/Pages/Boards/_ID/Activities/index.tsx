import Box        from '@mui/material/Box'
import Structure  from './Structure'
import Tools      from './Tools'
import Properties from './Properties'
import Settings   from './Settings'

function Activities () {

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

export default Activities
