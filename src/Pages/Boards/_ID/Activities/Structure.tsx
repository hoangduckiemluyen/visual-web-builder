import Tooltip                 from '@mui/material/Tooltip'
import Button                  from '@mui/material/Button'
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined'

function Structure () {

  return (
    <Tooltip title='Structure' placement='right'>
      <Button data-variant='vwbCustom' sx={{minWidth: 0}}>
        <AccountTreeOutlinedIcon />
      </Button>
    </Tooltip>
  )
}

export default Structure
