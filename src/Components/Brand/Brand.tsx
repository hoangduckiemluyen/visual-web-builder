import Tooltip             from '@mui/material/Tooltip'
import Button              from '@mui/material/Button'
import AppRegistrationIcon from '@mui/icons-material/AppRegistration'
import Typography          from '@mui/material/Typography'

function Brand() {

  return (
    <Tooltip title='Visual Web Builder'>
      <Button sx = {{
      display   : 'flex',
      alignItems: 'center',
      minWidth  : 0
    }}>
      <AppRegistrationIcon sx = {{fontSize : '1.8rem', color: 'primary.main'}} />
      {/* <Typography data-variant='vwbCustom' >VWB</Typography> */}
    </Button>
    </Tooltip>
  )
}

export default Brand
