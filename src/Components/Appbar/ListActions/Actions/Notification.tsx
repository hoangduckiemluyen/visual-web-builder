import Button                  from '@mui/material/Button'
import Tooltip                 from '@mui/material/Tooltip'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'

function Notification() {
  return (
    <Tooltip title='Notification'>
      <Button data-variant='vwbCustom' sx={{minWidth: 0}}>
        <NotificationsNoneOutlinedIcon />
      </Button>
    </Tooltip>
  )
}

export default Notification
