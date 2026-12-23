import Button              from '@mui/material/Button'
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import Typography          from '@mui/material/Typography'

function Brand() {

  return (
    <Button sx = {{
      display: 'flex',
      alignItems: 'center',
      minWidth: 0
    }}>
      <AppRegistrationIcon sx = {{fontSize : '2rem', color: 'primary.main'}} />
      {/* <Typography data-variant='vwbCustom' >VWB</Typography> */}
    </Button>
  )
}

export default Brand