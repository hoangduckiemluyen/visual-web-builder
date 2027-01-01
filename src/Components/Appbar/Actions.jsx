import Fullscreen from './Actions/Fullscreen'
import Help from './Actions/Help'
import ThemeSwitch from './Actions/ThemeSwitch'
import User from './Actions/User'

function Actions({className}) {

  return (
    <div className={className}>
      <ThemeSwitch />
      <Help />
      <User />
      <Fullscreen />
    </div>
  )
}

export default Actions
