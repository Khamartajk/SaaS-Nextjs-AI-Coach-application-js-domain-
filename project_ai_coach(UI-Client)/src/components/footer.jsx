import React from 'react'

const Footer = () => {
  return (
            <footer className=" bg-muted/50 py-12">
              <div className="container w-full  mx-auto pt-4 text-center text-sm text-white">
                &copy; {new Date().getFullYear()} Tech With Qamar. All rights reserved.
              </div>
             </footer>
  )
}

export default Footer