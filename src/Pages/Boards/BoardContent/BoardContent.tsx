import Box         from '@mui/material/Box'
import Activities  from './ListActivities/ListActivities'
import Sidebar     from './ListSidebar/ListSidebar'
import MainContent from './MainContent/MainContent'

function BoardContent() {
  return (
    <Box
      sx={{
        display: 'flex',
        width  : '100%',
        height : (theme) => `calc(${theme.custom.appHeight} - ${theme.custom.appBarHeight})`,
      }}
    >
      <Activities />
      <Sidebar />
      <MainContent />
    </Box>
  )
}

export default BoardContent
