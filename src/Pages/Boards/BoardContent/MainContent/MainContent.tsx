import Typography from '@mui/material/Typography'
import Box        from '@mui/material/Box'

function MainContent () {

  return (
    <Box sx={{
      flex    : 1,
      width   : 'fit-content',
      minWidth: '200px',
      height  : '100%',
      padding : '5px 10px',
    }}>
      <Typography 
      sx={{
        fontSize     : '0.875rem',
        paddingBottom: '4px',
        marginBottom : '10px',
        borderBottom : '1px solid var(--mui-palette-text-primary)'
      }}>Hello world Project</Typography>

      <Box sx={{
      }}>
        <Typography sx={{
          fontSize     : '0.875rem',
          paddingBottom: '4px',
          marginBottom : '10px',
          borderBottom : '1px solid var(--mui-palette-text-primary)'
        }}>Hello world</Typography>
      </Box>
    </Box>
  )
}

export default MainContent
