import Button                  from '@mui/material/Button'
import Tooltip                 from '@mui/material/Tooltip'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'

function Help() {
  return (
    <Tooltip title='Help'>
      <Button data-variant='vwbCustom' sx={{minWidth: 0}}>
        <HelpOutlineOutlinedIcon />
      </Button>
    </Tooltip>
  )
}

export default Help
