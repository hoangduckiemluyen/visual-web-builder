import {createTheme} from "@mui/material/styles"

declare module '@mui/material/styles' {
  interface Theme {
    custom: Record<string, any>
  }
  interface ThemeOptions {
    custom?: Record<string, any>
  }
}

const theme = createTheme ({
  custom: {
    appHeight : "100vh",
    appBarHeight : "50px",
    navBarHeight : "60px",
  },
  cssVariables: {
    colorSchemeSelector: 'class'
  },
  colorSchemes: {
    light: true,
    dark: true,
  }
})


export default theme
