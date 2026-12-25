import Box                       from '@mui/material/Box'
import Button                    from '@mui/material/Button'
import Typography                from '@mui/material/Typography'
import AddIcon                   from '@mui/icons-material/Add'
import AdsClickIcon              from '@mui/icons-material/AdsClick'
import MenuOutlinedIcon          from '@mui/icons-material/MenuOutlined'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import ArrowDropDownCircleOutlinedIcon from '@mui/icons-material/ArrowDropDownCircleOutlined'
function Tools() {
  return (
    <Box sx={{
      display      : 'flex',
      flexDirection: 'column',
      alignItems   : 'flex-start',
      gap          : 1
    }}>
      
      <Button 
        variant='outlined' 
        data-variant='vwbCustom'
        sx={{
        width         : '100%',
        display       : 'flex',
        flexDirection : 'row',
        alignItems    : 'center',
        justifyContent: 'flex-start',
        gap           : 1
      }}>
        <AdsClickIcon sx={{fontSize: '1rem'}}/>
        <Typography sx={{fontSize: '0.8rem'}}>Button</Typography>
      </Button>
      <Button 
        variant='outlined' 
        data-variant='vwbCustom'
        sx={{
        width         : '100%',
        display       : 'flex',
        flexDirection : 'row',
        alignItems    : 'center',
        justifyContent: 'flex-start',
        gap           : 1
      }}>
        <MenuOutlinedIcon sx={{fontSize: '1rem'}}/>
        <Typography sx={{fontSize: '0.8rem'}}>Mobile menu</Typography>
      </Button>
      <Button 
        variant='outlined' 
        data-variant='vwbCustom'
        sx={{
        width         : '100%',
        display       : 'flex',
        flexDirection : 'row',
        alignItems    : 'center',
        justifyContent: 'flex-start',
        gap           : 1
      }}>
        <AccountCircleOutlinedIcon sx={{fontSize: '1rem'}}/>
        <Typography sx={{fontSize: '0.8rem'}}>Avatar</Typography>
      </Button>
      <Button 
        variant='outlined' 
        data-variant='vwbCustom'
        sx={{
        width         : '100%',
        display       : 'flex',
        flexDirection : 'row',
        alignItems    : 'center',
        justifyContent: 'flex-start',
        gap           : 1
      }}>
        <ArrowDropDownCircleOutlinedIcon sx={{fontSize: '1rem'}}/>
        <Typography sx={{fontSize: '0.8rem'}}>Dropdown</Typography>
      </Button>
    </Box>
  )
}

export default Tools
