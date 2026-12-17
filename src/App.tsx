import Container from "@mui/material/Container"
import Box from "@mui/material/Box"

import Declaration from "./Declaration" 

const Decl = Declaration

function App() {

  return (

    <>
      <Container  disableGutters maxWidth={false}  sx={{
                  height: Decl.app.height, 
                  backgroundColor: 'primary.main'}}
      >
        <Box sx={{width: Decl.app.appBar.width, 
                  height: Decl.app.appBar.height, 
                  backgroundColor: "red"}}
        >

        </Box>

        <Box sx={{width: Decl.app.boardBar.width, 
                  height: Decl.app.boardBar.height, 
                  backgroundColor: "pink"}}
        >

        </Box>

        <Box sx={{width: Decl.app.boardContent.width, 
                  height: `calc( ${ 
                    Decl.app.height} - ( 
                    ${Decl.app.appBar.height} + 
                    ${Decl.app.boardBar.height} + 
                    ${Decl.app.footer.height}) )`, 
                  backgroundColor: "white"}}
        >

        </Box>
        <Box sx={{width: Decl.app.footer.width, 
                  height: Decl.app.footer.height, 
                  backgroundColor: "black"}}
        >

        </Box>
      </Container>
    </>
  )
}

export default App
