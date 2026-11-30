import { redirect } from "next/navigation"
import { getCurrentUser } from "../services/session"
import { generateToken } from "../actions/users"

export const dynamic = "force-dynamic"

export default async function MyProfile() {
	const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  return (
    <div className="max-w-2xl p-6 bg-gray-800 m-4">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>
      <p>Name: {user.name}</p>
      <p>Username: {user.username}</p>
      <hr className="my-6 border-t border-gray-300" />
      <h3 className="text-2xl font-bold mb-4 mt-8">API Token</h3>
      <div className="bg-gray-600 p-4">
        {user.token ? 
					<div>
						<p>Current token:</p>
						<p className="bg-gray-300 p-2 mt-2 text-black">{user.token}</p>
					</div> 
					: <p>No token has been generated yet.</p>}
      </div>
			<form action={generateToken}>
				<button 
					type="submit" 
					className="bg-gray-600 hover:bg-green-500 px-3 py-1 mt-4 rounded text-sm"
				>
					Generate New Token
				</button>
			</form>
    </div>
  )
}    