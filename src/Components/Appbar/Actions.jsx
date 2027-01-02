import Fullscreen  from './Actions/Fullscreen'
import Help        from './Actions/Help'
import AppSettings    from './Actions/AppSettings'
import ThemeSwitch from './Actions/ThemeSwitch'
import User        from './Actions/User'

function Actions({className}) {

  return (
    <div className={className}>
      <ThemeSwitch />
      <Help />
      <AppSettings />
      <User />
      <Fullscreen />
    </div>
  )
}

export default Actions
