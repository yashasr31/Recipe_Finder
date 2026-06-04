import React, { createContext } from 'react'

export let AppContext = createContext()

export const AppProvider = ({ children }) => {

  let appName = "Recipe Finder App"

  return (
    <AppContext.Provider value={{ appName }}>
      {children}
    </AppContext.Provider>
  )
}