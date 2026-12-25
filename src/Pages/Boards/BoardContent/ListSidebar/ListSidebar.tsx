import Box        from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Structure  from './Structure/Structure'
import Tools      from './Tools/Tools'
import Properties from './Properties/Properties'


function ListSidebar () {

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
      {/* <Tools /> */}
        <Properties />
    </Box>
  )
}

export default ListSidebar