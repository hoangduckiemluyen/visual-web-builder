import Container    from '@mui/material/Container'
import Appbar       from '@vwb/Components/Appbar/Appbar'
import BoardContent from './BoardContent/BoardContent'

function Board() {
  return (
    <Container
      disableGutters
      maxWidth = {false}
      sx = {{ height: (theme) => theme.custom.appHeight, overflow: 'hidden'}}
    >
      <Appbar />
      <BoardContent />
    </Container>
  )
}

export default Board
