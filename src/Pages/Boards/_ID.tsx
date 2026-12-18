import Container from "@mui/material/Container"
import Box from "@mui/material/Box"

function Board () {

  return (
      <Container  disableGutters maxWidth={false}  sx={{
                  height: (theme)=> theme.custom.appHeight, 
                  backgroundColor: 'primary.main'}}
      >

        <Box sx={{width: '100%',
                  height: (theme)=> theme.custom.appBarHeight, 
                  backgroundColor: "pink"}}
        >
          
        </Box>

        <Box sx={{width: '100%', 
                  height: (theme)=> `calc(${theme.custom.appHeight} - ${theme.custom.appBarHeight})`, 
                  backgroundColor: "red"}}
        >

        </Box>
      </Container>
  )
}

export default Board
