"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useNotification } from "../components/NotificationContext"

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState("")

  const { showNotification } = useNotification()

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      router.push("/")
      router.refresh()
      showNotification("Logged in successfully")
    }
  }

  return (
    <div className="max-w-2xl p-6">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {error && <p data-testid="error-message" style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3">
          <label htmlFor="username">Username</label>
          <div>
            <input 
              id="username"
              type="text" 
              name="username" 
              required
              className="rounded bg-white px-3 py-1.5 text-black" 
            />
          </div>
          <label htmlFor="password">Password</label>
          <div>
            <input 
              id="password"
              type="password" 
              name="password" 
              required 
              className="rounded bg-white px-3 py-1.5 text-black" 
            />
          </div>
        </div>
        <button 
          type="submit" 
          className="bg-gray-600 hover:bg-green-500 px-3 py-1 mt-2 rounded text-sm"
          data-testid="login-button"
        >
            Login
        </button>
      </form>
    </div>
  )
}