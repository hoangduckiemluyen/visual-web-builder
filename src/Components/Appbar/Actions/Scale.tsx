import Box                        from '@mui/material/Box'
import InputLabel                 from '@mui/material/InputLabel'
import MenuItem                   from '@mui/material/MenuItem'
import FormControl                from '@mui/material/FormControl'
import Select                     from '@mui/material/Select'
import Typography                 from '@mui/material/Typography'
import type { SelectChangeEvent } from '@mui/material/Select'

function Scale() {

  let selected = '50'

  const handleChange = (event: SelectChangeEvent) => {
    selected = event.target.value
  }


  return (

    <Box>
      <FormControl fullWidth size='small'>
        <InputLabel id='scale-select-label' data-variant='vwbCustom'>Scale</InputLabel>
        <Select  
          data-variant = 'vwbCustom'
          labelId      = 'scale-select-label'
          id           = 'scale-select'
          value        = {selected}
          label        = {selected}
          onChange     = {handleChange}
        >
          <MenuItem data-variant='vwbCustom' value={'50'}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, minWidth: '30px'}}>
              <Typography>50%</Typography>
            </Box>
          </MenuItem>
          <MenuItem data-variant='vwbCustom' value={'100'}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, minWidth: '30px'}}>
              <Typography>100%</Typography>
            </Box>
          </MenuItem>
          <MenuItem data-variant='vwbCustom' value={'150'}>
            <Box sx={{display: 'flex', alignItems: 'center', gap: 2, minWidth: '30px'}}>
              <Typography >150%</Typography>
            </Box>
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  )
}

export default Scale
