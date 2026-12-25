import { createTheme } from '@mui/material/styles'
import type {} from '@mui/x-tree-view/themeAugmentation'

declare module '@mui/material/styles' {
  interface Theme {
    custom: Record<string, any>
  }
  interface ThemeOptions {
    custom?: Record<string, any>
  }
}

const theme = createTheme(
  {
    custom: {
      appHeight   : '100vh',
      appBarHeight: '50px',
      navBarHeight: '60px',
      fontSize    : '0.875rem',
      iconHeigh   : '20px',
      iconFontSize: '1.2rem'
    },

    cssVariables: {
      colorSchemeSelector: 'class'
    },

    colorSchemes: {
      light: true,
      dark: true,
    },

    components: {

      MuiCssBaseline: {
        styleOverrides: {
          body: {
            // firefox
            '*': {
              scrollbarWidth: 'thin',
              scrollbarColor: 'var(--mui-palette-text-primary) transparent'
            },
            /* width */
            '*::-webkit-scrollbar': {
              width: '4px',
              height: '4px',
            },

            /* Track */
            '*::-webkit-scrollbar-track': {
              background: 'transparent'
            },

            /* Handle */
            '*::-webkit-scrollbar-thumb': {
              background: 'var(--mui-palette-primary-main)',
              borderRadius: '8px'
            },

            /* Handle on hover */
            '*::-webkit-scrollbar-thumb:hover': {
              background: 'var(--mui-palette-primary-main)'
            }

            
          }
        }
      },

      MuiTreeItem: {
        styleOverrides: {
          label: {
            fontSize: '0.875rem',
          },
          iconContainer: {
            '& svg': {
              fontSize: '1.2rem',
            },
          },
        },
      },

      MuiButton: {
        styleOverrides: {
          root: {
            '&[data-variant="vwbCustom"]': {
              textTransform: 'none',
              fontSize     : '0.875rem',
              padding      : '4px 8px',
              // minWidth: 0,
              color: 'var(--mui-palette-text-primary)',
              '&:hover': {
                color: 'var(--mui-palette-primary-main)',
                background: 'transparent'
              },
            },
          }
        }
      },

      MuiTextField: {
        styleOverrides: {
          root: {
            '&[data-variant="vwbCustom"]': {
              height: '30px',
              textTransform: 'none',
              fontSize     : '0.875rem',
              color: 'var(--mui-palette-text-primary)',
              '&:hover': {
                color: 'var(--mui-palette-primary-main)',
                background: 'transparent'
              },
              '& .MuiInputBase-root': {
                height: '100%',
                fontSize: '0.875rem',
              },
              '& .MuiInputBase-input': {
                height: '30px',
                boxSizing: 'border-box',
              },
              '& .MuiOutlinedInput-root': {
                borderWidth: '1px',
                outline: 'none',
                '& fieldset': { borderColor: 'var(--mui-palette-text-primary)', borderWidth: '1px' }, // mặc định
                '&:hover fieldset': { borderColor: '#0284c7' }, // hover
                '&.Mui-focused fieldset': { borderColor: '#dc2626' }, // focus
                '&.Mui-error fieldset': { borderColor: '#dc2626' }, // error
              },

              '& .MuiFormLabel-root': {
                fontSize: '0.875rem',
                height: '30px',
                top: '2px'
              },
              '& .MuiFormLabel-root:not(.MuiInputLabel-shrink)': {
                transform: 'translate(12px, 3px) scale(1)',
              },
              // Trạng thái đã nổi lên trên viền
              '& .MuiFormLabel-root.MuiInputLabel-shrink': {
                transform: 'translate(14px, -9px) scale(0.75)',
              },
              
            },
          }
        }
      },
      
      
      MuiInputLabel: {
        styleOverrides: {
          root: {
            '&[data-variant="vwbCustom"]': {
              color:'var(--mui-palette-text-primary)',
              fontSize: '0.875rem',
              left: '-2px',
              top: '1px'
            }
          }
        }
      },

      MuiSelect: {
        styleOverrides: {
          root: {
            '&[data-variant="vwbCustom"]': {
              height: '30px !important',
            },
            '&[data-variant="vwbCustom"] .MuiOutlinedInput-notchedOutline': {
              borderColor:'var(--mui-palette-text-primary)',
              borderWidth: '1px'
            },
          },
          icon: {
            '.MuiInputBase-root[data-variant="vwbCustom"] &': {
              color: 'var(--mui-palette-text-primary)',
              fontSize: '1.2rem',
            }
          },
          select: {
            '.MuiInputBase-root[data-variant="vwbCustom"] & .MuiTypography-root': {
              fontSize: '0.875rem',
              color: 'var(--mui-palette-text-primary)',
              position: 'relative',
              top: '1px',
            },
            '.MuiInputBase-root[data-variant="vwbCustom"] & svg, .MuiInputBase-root[data-variant="vwbCustom"] & i': {
              height: '20px',
              color: 'var(--mui-palette-text-primary)',
              position: 'relative',
              top: '1px',
            }
          }
        }
      },

      MuiMenuItem: {
        styleOverrides: {
          root: {
            '& .MuiTypography-root': {
              fontSize: '0.875rem',
              color: 'var(--mui-palette-text-primary)',
            },
            '& svg, & i': {
              height: '20px',
              color: 'var(--mui-palette-text-primary)',
            }
          }
        }
      },

      MuiAvatar: {
        styleOverrides: {
          root: {
            '&[data-variant="vwbCustom"]' : {
              height: '34px',
              width: 'auto',
              aspectRatio: '1/1'
            }
          }
        }
      }

    }
  }
)

export default theme
