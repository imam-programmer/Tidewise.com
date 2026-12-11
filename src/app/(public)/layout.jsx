import Footer from '@/components/Footer'
import PublicNav from '@/shared/PublicNav'
import React from 'react'

const layout = ({ children }) => {
  return (
    <div>
      <PublicNav/>
      {children}
       <Footer/>
      </div>
  )
}

export default layout