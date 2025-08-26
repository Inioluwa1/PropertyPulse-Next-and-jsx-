import React from 'react'
import '@/assets/styles/global.css'

//metadata helps you set SEO tags
export const metadata = {
  title: "Property-pulse | Find the perfect rental",
  description: "Find your dream rental property",
  keywords: 'rental, find rentals, find properties'
}

const MainLayout = ({children}) => {
  return (
    <html lang="en">
      <body> 
        <div> {children} </div>
      </body>
    </html>
  )
}

export default MainLayout
