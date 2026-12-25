import Box      from '@mui/material/Box'
import Button   from '@mui/material/Button'
import MenuIcon from '@mui/icons-material/Menu'
import File     from './Menus/File'
import Edit     from './Menus/Edit'
import View     from './Menus/View'
import Export   from './Menus/Export'

function ListMenu () {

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

export default ListMenu
