import Container from "@mui/material/Container";
import Box       from "@mui/material/Box";
import Appbar    from "@vwb/Components/Appbar";

function Board() {
  return (
    <Container
      disableGutters
      maxWidth = {false}
      sx = {{ height: (theme) => theme.custom.appHeight, overflow: 'hidden'}}
    >
      {/* Appbar --------------------------------------------- */}
      <Appbar />

      {/* Board content --------------------------------------- */}
      <Box
        sx={{
          width: "100%",
          height: (theme) => `calc(${theme.custom.appHeight} - ${theme.custom.appBarHeight})`,
        }}
      ></Box>
    </Container>
  );
}

export default Board;
