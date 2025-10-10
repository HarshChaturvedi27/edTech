'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const memoizedChildren = React.useMemo(() => children, [children])

  return (
    <NextThemesProvider 
      {...props} 
      attribute="class"
      defaultTheme="system"
    >
      {memoizedChildren}
    </NextThemesProvider>
  )
}
