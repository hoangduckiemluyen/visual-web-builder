import { StrictMode }        from 'react'
import { createRoot }        from 'react-dom/client'
import CustomTheme           from './CustomTheme.jsx'
import App                   from './App.jsx'

import './Main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CustomTheme>
      <App />
    </CustomTheme>
  </StrictMode>
)
