import Box      from '@mui/material/Box'
import MenuIcon from '@mui/icons-material/Menu';
import File     from './File'
import Edit     from './Edit'
import View     from './View'
import Export   from './Export'
import { Button } from '@mui/material';

function Menu () {

  return (
    <>
      <Box
        sx={{
          display       : {xs: 'flex', sm: 'none'},
          justifyContent: 'flex-start',
          flex          : 1,
        }}
      >
        <Button 
          data-variant = 'vwbCustom'
          sx           = {{ minWidth: 0 }}
        >
          <MenuIcon />
        </Button>
      </Box>
      <Box 
        sx={{
          display       : {xs: 'none', sm: 'flex'},
          alignItems    : 'center',
          flex          : 1,
          gap           : 1
        }}
      >
        <File />
        <Edit />
        <View />
        <Export />
      </Box>
    </>
  )
}

export default Menu
