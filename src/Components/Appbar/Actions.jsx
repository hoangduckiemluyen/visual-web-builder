import ThemeToggle from '@vwb/Components/ThemeToggle'
import Fullscreen  from './Actions/Fullscreen'
import Help        from './Actions/Help'
import AppSettings from './Actions/AppSettings'
import User        from './Actions/User'

function Actions({className}) {

  return (
    <div className={className}>
      <ThemeToggle />
      <Help />
      <AppSettings />
      <User />
      <Fullscreen />
    </div>
  )
}

export default Actions
