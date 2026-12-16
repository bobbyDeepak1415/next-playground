import Link from 'next/link'
import React from 'react'

const UsersPage = () => {
  return (
    <div>
      Userspage

<ul>
    <li><Link href='/users/id'>User 1</Link></li>
    <li><Link href='/users/id'>User 2</Link></li>
    <li><Link href='/users/id'>User 3</Link></li>
</ul>


    </div>
  )
}

export default UsersPage
