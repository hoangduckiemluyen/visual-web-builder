import Box         from '@mui/material/Box'
import Brand       from '@vwb/Components/Brand/Brand'
import ThemeSelect from '@vwb/Components/ThemeSelect/ThemeSelect'
import File        from './Menus/File'
import Edit        from './Menus/Edit'
import View        from './Menus/View'
import Export      from './Menus/Export'
import User        from './Actions/User'
import Search      from './Actions/Search'
import Help        from './Actions/Help'

function Appbar() {
  return (
    <Box
      sx={{
        width         : '100%'         ,
        height        : (theme)        => theme.custom.appBarHeight,
        display       : 'flex'         ,
        alignItems    : 'center'       ,
        justifyContent: 'space-between',
        borderBottom  : '1px solid'    ,
        borderColor   : 'primary.main'
      }}
    >
      <Brand />

      <Box 
        sx={{
          display       : 'flex'         ,
          alignItems    : 'center'       ,
          flex          : '1'
        }}
      >
        <File />
        <Edit />
        <View />
        <Export />
      </Box>

      <Box sx = {{
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>

        <Search />
        <Help />
        <ThemeSelect />
        <User />
      </Box>
    </Box>
  )
}

export default Appbar
