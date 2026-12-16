import { useColorScheme} from "@mui/material"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"


function ChangeThemeButton() {

  const { mode, setMode } = useColorScheme();
  
  return (
    <Button variant="outlined" color="info" onClick={()=>{
      setMode( mode === 'light' ? 'system' : 'light')
      console.log(mode)
      
      }}>
        {mode === 'light' ? 'turn dark' : 'turn light'}
    </Button>
  )
}

function App() {

  return (

    <>

      <ChangeThemeButton />
      <Typography variant="h1" color="primary"> Hello world</Typography>
      <Typography variant="h2" color="secondary"> Hello world</Typography>
      <Typography variant="h3" color="error"> Hello world</Typography>
      
      <Button variant="text" color="secondary">Button 2</Button>
      <Button variant="contained" color="error">Button 3</Button>
    </>
  )
}

export default App
