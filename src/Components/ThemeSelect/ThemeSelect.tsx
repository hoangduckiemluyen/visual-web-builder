import Box                        from '@mui/material/Box'
import InputLabel                 from '@mui/material/InputLabel'
import MenuItem                   from '@mui/material/MenuItem'
import FormControl                from '@mui/material/FormControl'
import Select                     from '@mui/material/Select'
import Typography                 from '@mui/material/Typography'
import type { SelectChangeEvent } from '@mui/material/Select'
       import { useColorScheme }  from '@mui/material/styles'
import DarkModeOutlinedIcon       from '@mui/icons-material/DarkModeOutlined'
import Brightness5OutlinedIcon    from '@mui/icons-material/Brightness5Outlined'
import DesktopWindowsOutlinedIcon from '@mui/icons-material/DesktopWindowsOutlined'

function ThemeSelect() {

  const {mode, setMode} = useColorScheme()
  const handleChange = (event: SelectChangeEvent) => {
    setMode(event.target.value as 'system' | 'light' | 'dark')
  }

  if (!mode) return null

  return (

    <Box>
      <FormControl fullWidth size='small'>
        <InputLabel id="mode-select-label" data-variant='vwbCustom'>Mode</InputLabel>
        <Select  
          data-variant = 'vwbCustom'
          labelId      = "mode-select-label"
          id           = "mode-select"
          value        = {mode}
          label        = {mode}
          onChange     = {handleChange}
        >
          <MenuItem data-variant='vwbCustom' value={'light'}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, minWidth: '80px'}}>
              <Brightness5OutlinedIcon />
              <Typography>Light</Typography>
            </Box>
          </MenuItem>
          <MenuItem data-variant='vwbCustom' value={'dark'}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, minWidth: '80px'}}>
              <DarkModeOutlinedIcon />
              <Typography>Dark</Typography>
            </Box>
          </MenuItem>
          <MenuItem data-variant='vwbCustom' value={'system'}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, minWidth: '80px'}}>
              <DesktopWindowsOutlinedIcon />
              <Typography >System</Typography>
            </Box>
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  )
}

export default ThemeSelect
