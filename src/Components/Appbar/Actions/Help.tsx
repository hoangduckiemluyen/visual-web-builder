import Button                  from '@mui/material/Button'
import Tooltip                 from '@mui/material/Tooltip'
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined'

function Help() {
  return (
    <Tooltip title='Help'>
      <Button variant='vwbCustom' >
        <HelpOutlineOutlinedIcon sx={{height: '20px !important', fontWeight: 100}}/>
      </Button>
    </Tooltip>
  )
}

export default Help
