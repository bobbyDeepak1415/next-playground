import Link from 'next/link'
import React, { Suspense } from 'react'

const layout = ({children}:{children:React.ReactNode}) => {
  return (
     <main>

        <nav className="flex gap-3 text-3xl p-2">
          <Link href='/'>Home</Link>
          <Link href='/about'>About</Link>
          <Link href='/users'>Users</Link>
        </nav>


        <Suspense fallback={<p>Loading...</p>}>

        {children}
        </Suspense>
        </main>
  )
}

export default layout
