import Menu    from "./Appbar/Menu.jsx";
import Actions from "./Appbar/Actions.jsx";

export default function Appbar() {
  return (
    <>
      <div className="flex align-center, justify-between w-full gap-1 border border-gray-500 rounded-md"> 
        <Menu className="flex-1" />
        <Actions className="flex align-center gap-1" />
      </div>
    </>
  )
}
