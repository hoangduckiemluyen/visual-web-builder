import Tooltip                 from '@mui/material/Tooltip'
import Button                  from '@mui/material/Button'
import SettingsOutlinedIcon    from '@mui/icons-material/SettingsOutlined'

function Settings () {

  return (
    <Tooltip title='Settings' placement='right'>
      <Button data-variant='vwbCustom' sx={{minWidth: 0}}>
        <SettingsOutlinedIcon />
      </Button>
    </Tooltip>
  )
}

export default Settings
