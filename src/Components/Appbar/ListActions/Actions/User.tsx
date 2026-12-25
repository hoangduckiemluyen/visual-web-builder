import * as React   from "react"
import Button       from "@mui/material/Button"
import Menu         from "@mui/material/Menu"
import MenuItem     from "@mui/material/MenuItem"
import Divider      from "@mui/material/Divider"
import ListItemText from "@mui/material/ListItemText"
import ListItemIcon from "@mui/material/ListItemIcon"
import Typography   from "@mui/material/Typography"
import ContentCut   from "@mui/icons-material/ContentCut"
import ContentCopy  from "@mui/icons-material/ContentCopy"
import ContentPaste from "@mui/icons-material/ContentPaste"
import Cloud        from "@mui/icons-material/Cloud"
import Avatar       from '@mui/material/Avatar';

function User() {
  const id          = React.useId()
  const buttonId    = `${id}-button`
  const menuId      = `${id}-menu`
  const [anchorEl   , setAnchorEl] = React.useState<null | HTMLElement>(null)
  const open        = Boolean(anchorEl)
  const handleClick = (event : React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = ()                => {
    setAnchorEl(null)
  }

  return (
    <div>
      <Button
        data-variant         ='vwbCustom'
        id                   ={buttonId}
        aria-controls        ={open ? menuId : undefined}
        aria-haspopup        ="true"
        aria-expanded        ={open}
        onClick              ={handleClick}
        sx                   ={{minWidth: 0}}
      >
        <Avatar data-variant='vwbCustom' alt="Luyen Hoang" src="https://scontent.fbmv1-1.fna.fbcdn.net/v/t39.30808-6/876505670_1622328449364101_6936774797754101027_n.jpg?stp=dst-jpg_tt6&cstp=mx959x960&ctp=s959x960&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=wSilAwcFiPEQ7kNvwEOrhDM&_nc_oc=AdonanWwwRncbxq3UqxkljFqc03T24vKcN-FdZOFEkQ1Iy1kcC2muNOe8s6a5c8PoC97AL4ZtNxYtezsra9jZCLs&_nc_zt=23&_nc_ht=scontent.fbmv1-1.fna&_nc_gid=Y-376L4aez3-95qSSkFDDw&_nc_ss=7b389&oh=00_AQVC1ynaedKOlYIyK_oEN0VoHaUAPhZtmLz_XeDQj-aGWA&oe=6B2C7C20" />
      </Button>

      <Menu
        id                   ={menuId}
        anchorEl             ={anchorEl}
        open                 ={open}
        onClose              ={handleClose}
        slotProps            ={{
          list               : {
            "aria-labelledby": buttonId      ,
          }                  ,
        }}
      >
        <MenuItem>
          <ListItemIcon>
            <ContentCut fontSize="small" />
          </ListItemIcon>
          <ListItemText>Cut</ListItemText>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            ⌘X
          </Typography>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <ContentCopy fontSize="small" />
          </ListItemIcon>
          <ListItemText>Copy</ListItemText>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            ⌘C
          </Typography>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <ContentPaste fontSize="small" />
          </ListItemIcon>
          <ListItemText>Paste</ListItemText>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            ⌘V
          </Typography>
        </MenuItem>
        <Divider />
        <MenuItem>
          <ListItemIcon>
            <Cloud fontSize="small" />
          </ListItemIcon>
          <ListItemText>Web Clipboard</ListItemText>
        </MenuItem>
      </Menu>
    </div>
  )
}

export default User
