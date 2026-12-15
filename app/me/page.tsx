import Link from "next/link"
import { redirect } from "next/navigation"
import { getCurrentUser } from "../services/session"
import { generateToken } from "../actions/users"
import { getReadingList } from "../services/blogs"
import { markBlogAsRead } from "../actions/blogs"

export const dynamic = "force-dynamic"

export default async function MyProfile() {
	const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const readingList = await getReadingList(user.id)
  const unread = readingList.filter((item) => !item.read)
  const read = readingList.filter((item) => item.read)

  return (
    <div className="max-w-2xl p-6 bg-gray-800 m-4 pb-10">
      <h2 data-testid="user-profile" className="text-2xl font-bold mb-4">My Profile</h2>
      <p data-testid="user-name">Name: {user.name}</p>
      <p data-testid="user-username">Username: {user.username}</p>
      <hr className="my-6 border-t border-gray-300" />
      <div data-testid="reading-list-section">
        <h3 className="text-2xl font-bold mb-4 mt-8">Reading list</h3>
        {readingList.length === 0 ?
          <p data-testid="empty-reading-list">Your reading list is empty.</p>
        :
        <div data-testid="unread-section">
          <h4 className="text-lg font-bold my-6">Unread</h4>
          {unread.length === 0 ? (
            <p data-testid="no-unread-blogs">No unread blogs.</p>
          ) : (
            <ul>
              {unread.map((item) => (
              <li key={item.id}>
                <div>
                  <div className="flex gap-4 bg-orange-300 my-4 p-4 text-black">
                    <Link href={`/blogs/${item.blog.id}`} className="hover:underline">
                      {item.blog.title} by {item.blog.author} 
                    </Link>
                    <form action={markBlogAsRead} className="ml-auto">
                      <input type="hidden" name="readingListId" value={item.id} />
                      <input type="hidden" name="read" value="true" />
                      <button 
                        type="submit" 
                        className="bg-gray-600 hover:bg-green-500 px-3 py-1 rounded text-sm"
                        data-testid="mark-read-"
                      >
                        Mark as read
                      </button>
                    </form>
                  </div>
                </div>
              </li>
              ))}
            </ul>
          )}
          <h4 className="text-lg font-bold my-6">Read</h4>
          {read.length === 0 ? (
            <p>No read blogs.</p>
          ) : (
            <ul>
            {read.map((item) => (
              <li key={item.id}>
                <div>
                  <div className="flex gap-4 bg-green-300 my-4 p-4 text-black">
                    <Link href={`/blogs/${item.blog.id}`} className="hover:underline">
                      {item.blog.title} by {item.blog.author} {item.read ? " (read)" : ""}
                    </Link>
                      <form action={markBlogAsRead} className="ml-auto">
                      <input type="hidden" name="readingListId" value={item.id} />
                      <input type="hidden" name="read" value="false" />
                      <button 
                        type="submit" 
                        className="bg-gray-600 hover:bg-green-500 px-3 py-1 rounded text-sm"
                      >
                        Mark as unread
                      </button>
                    </form>
                  </div>
                </div>
              </li>
            ))}
            </ul>
          )}
        </div>
        }
      </div>
      <hr className="my-10 border-t border-gray-300" />
      <h3 className="text-2xl font-bold mb-4 mt-8">API Token</h3>
      <div data-testid="api-token-section" className="bg-gray-600 p-4">
        {user.token ? 
					<div data-testid="token-display">
						<p>Current token:</p>
						<p data-testid="api-token" className="bg-gray-300 p-2 mt-2 text-black">{user.token}</p>
					</div> 
					: <p data-testid="no-token-message">No token has been generated yet.</p>}
      </div>
			<form action={generateToken}>
				<button 
					type="submit" 
          data-testid="generate-token-button"
					className="bg-gray-600 hover:bg-green-500 px-3 py-1 mt-4 rounded text-sm"
				>
					Generate New Token
				</button>
			</form>
    </div>
  )
}