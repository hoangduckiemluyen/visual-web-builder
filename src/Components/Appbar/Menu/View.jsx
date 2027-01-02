import {
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@vwb/Lib/Components/UI/menubar"

function View() {

  return (
    <>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>Fullscreen</MenubarItem>
            <MenubarItem>Default window</MenubarItem>
            <MenubarItem>Minimize</MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarItem>Explorer</MenubarItem>
            <MenubarItem>Tools</MenubarItem>
            <MenubarItem>Properties</MenubarItem>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </>
  )
}

export default View
