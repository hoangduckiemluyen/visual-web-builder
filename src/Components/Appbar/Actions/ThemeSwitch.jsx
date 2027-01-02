import React                     from "react"
import { Sun, Moon }             from "lucide-react"
import { Field }                 from "@vwb/Lib/Components/UI/field"
import { ThemeSwitch as Switch } from "@vwb/Lib/Components/UI/theme-switch"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@vwb/Lib/Components/UI/tooltip"


import { useEffect, useState } from "react"


"use client"

import { ThemeToggle } from "@vwb/Lib/Components/theme-toggle"


function ThemeSwitch() {

  // Lấy theme đã lưu trong localStorage, mặc định là 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light"
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
    localStorage.setItem("theme", theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"))
  }

  return (
    <Tooltip>
      <TooltipTrigger render={
        <Field orientation="horizontal" data-disabled className="w-fit">
          <ThemeToggle variant="ghost" size="icon" 
            dark={theme === 'light'}
            onClick = {toggleTheme}
          />
        </Field>
      } />
      <TooltipContent side="bottom">
        <p>Theme toggle</p>
      </TooltipContent>
    </Tooltip>
    
  )
}

export default ThemeSwitch



//   return (
//     <button
//       onClick={toggleTheme}
//       className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
//     >
//       {theme === "light" ? "🌙 Chế độ tối" : "☀️ Chế độ sáng"}
//     </button>
//   )
// }