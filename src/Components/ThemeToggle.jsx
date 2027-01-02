import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@vwb/Lib/Components/UI/tooltip'

import React                   from 'react'
import { useEffect, useState } from 'react'
import { Field }               from '@vwb/Lib/Components/UI/field'
import { ThemeToggle }         from '@vwb/Lib/Components/theme-toggle'


function ThemeSwitch() {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Field orientation='horizontal' data-disabled className='w-fit'>
          <ThemeToggle variant='ghost' size='icon' 
            dark={theme === 'light'}
            onClick = {toggleTheme}
          />
        </Field>
      } />
      <TooltipContent side='bottom'>
        <p>Theme toggle</p>
      </TooltipContent>
    </Tooltip>
  )
}

export default ThemeSwitch
