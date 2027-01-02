import { Menubar } from "@vwb/Lib/Components/UI/menubar"

import Edit   from './Menu/Edit'
import Export from './Menu/Export'
import File   from './Menu/File'
import View   from './Menu/View'

function Menu({className}) {

  return (
    <Menubar className={className + " border-0"}>
      <File />
      <Edit />
      <View />
      <Export />
    </Menubar>
  )
}

export default Menu
