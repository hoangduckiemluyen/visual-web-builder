import Box     from '@mui/material/Box'
import Brand   from '@vwb/Components/Brand/Brand'
import Menu    from './ListMenus/ListMenus'
import Actions from './ListActions/ListActions'


function Appbar() {
  return (
    <Box
      sx={{
      width         : '100%',
      height        : (theme) => theme.custom.appBarHeight,
      display       : 'flex',
      alignItems    : 'center',
      justifyContent: 'space-between',
      borderBottom  : '1px solid',
      borderColor   : 'primary.main',
      gap           : 1,
      paddingX      : {xs: '20px', sm: '8px'},
      overflowX     : 'auto',
      overflowY     : 'hidden'
      }}
    >
      <Brand />
      <Menu />
      <Actions />
      
    </Box>
  )
}

export default Appbar
