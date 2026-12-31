import '@radix-ui/themes/styles.css'
import { Theme, ThemePanel } from '@radix-ui/themes'

function CustomTheme({ children } ) {

  return (
    <Theme
      appearance="inherit"
      accentColor="indigo"
      grayColor="auto"
      panelBackground="translucent"
      radius="medium"
      scaling="100%"
    >
      <ThemePanel />
      {children}
    </Theme>
  )
}

export default CustomTheme

