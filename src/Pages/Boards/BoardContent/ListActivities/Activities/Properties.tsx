import Tooltip             from '@mui/material/Tooltip'
import Button              from '@mui/material/Button'
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'

function Properties () {

  return (
    <Tooltip title='Properties' placement='right'>
      <Button data-variant='vwbCustom' sx={{minWidth: 0}}>
        <ArticleOutlinedIcon />
      </Button>
    </Tooltip>
  )
}

export default Properties
