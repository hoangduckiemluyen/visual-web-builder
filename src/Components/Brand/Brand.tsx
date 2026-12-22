import ExtensionIcon from '@mui/icons-material/Extension'
import Box           from '@mui/material/Box'
import Typography    from '@mui/material/Typography'

function Brand() {

  return (
    <Box sx = {{
      display: 'flex',
      alignItems: 'center',
    }}>
      <ExtensionIcon sx = {{fontSize : '2rem', color: 'primary.main'}} />
      <Typography variant='body1' >VWB</Typography>
    </Box>
  )
}

export default Brand