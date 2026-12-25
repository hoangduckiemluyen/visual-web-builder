import { Box } from '@mui/material'
import TextField from '@mui/material/TextField'

function Properties() {
  return (
    <Box sx={{
      display      : 'flex',
      flexDirection: 'column',
      alignItems   : 'stretch',
      gap          : 1
    }}>

      <TextField
        label        = "Password"
        data-variant = 'vwbCustom'
      />
      <TextField
        label        = "Password"
        data-variant = 'vwbCustom'
      />
      <TextField
        label        = "Password"
        data-variant = 'vwbCustom'
      />
    </Box>
  )
}

export default Properties
