"use client"

import { useSession, signOut } from "next-auth/react"
import NavLink from "./NavLink"

export default function NavBar() {
  const { data: session } = useSession()

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex items-center gap-4">
      <NavLink href="/">home</NavLink>
      {" | "}
      <NavLink href="/blogs">blogs</NavLink>
      {" | "}
      <NavLink href="/users">users</NavLink>
      {" | "}
      <div className="ml-auto flex items-center gap-6">
      {session ? (
        <>
          <NavLink href="/blogs/new">create new</NavLink>
          {" | "}
          <em className="text-green-500">{session.user?.name} logged in</em>{" "}
          <NavLink href="/me">me</NavLink>{" "}
          <button onClick={() => signOut()} className="bg-gray-600 hover:bg-red-500 px-3 py-1 rounded text-sm">logout</button>
        </>
      ) : (
        <>
          <NavLink href="/login">login</NavLink>
          {" | "}
          <NavLink href="/register">register</NavLink>
        </>
      )}
      </div>
    </nav>
  )
}