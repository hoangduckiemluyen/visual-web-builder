import Tooltip                 from '@mui/material/Tooltip'
import Button                  from '@mui/material/Button'
import ExtensionOutlinedIcon from '@mui/icons-material/ExtensionOutlined'
function Tools () {

  return (
    <Tooltip title='Tools' placement='right'>
      <Button data-variant='vwbCustom' sx={{minWidth: 0, fontSize: '3rem !important'}}>
        <ExtensionOutlinedIcon />
      </Button>
    </Tooltip>
  )
}

export default Tools
