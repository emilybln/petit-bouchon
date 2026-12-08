import { Global, css, useTheme } from '@emotion/react'

export function GlobalStyles() {
  const theme = useTheme()
  return (
    <Global
      styles={css`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: ${theme.font.body};
          background: ${theme.colors.background};
          color: ${theme.colors.text};
          -webkit-font-smoothing: antialiased;
        }
        a {
          color: inherit;
        }
        input,
        select,
        textarea,
        button {
          font: inherit;
        }
      `}
    />
  )
}
