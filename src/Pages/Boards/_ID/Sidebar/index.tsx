import Box        from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Structure  from './Structure'
import Tools      from './Tools'


function Sidebar () {

  return (
    <Box sx={{
      width      : 'fit-content',
      minWidth   : '200px',
      height     : '100%',
      padding: '5px 10px', 
      borderRight: '1px solid var(--mui-palette-primary-main)'
    }}>
      <Typography 
      sx={{
        fontSize: '0.875rem', 
        paddingBottom: '4px', 
        marginBottom: '10px', 
        borderBottom: '1px solid var(--mui-palette-text-primary)'
      }}>Structure</Typography>

      {/* <Structure /> */}
        <Tools />
    </Box>
  )
}

export default Sidebar