import { notFound } from "next/navigation"
import { getBlogById, isInReadingList } from "../../services/blogs"
import { addBlogLike, addToReadingList } from "../../actions/blogs"
import { getCurrentUser } from "../../services/session"

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))
  const currentUser = await getCurrentUser()

  if (!blog) {
    notFound()
  }

  const canAddToList =
    currentUser &&
    currentUser.id !== blog.userId &&
    !(await isInReadingList(currentUser.id, blog.id))

  return (
    <div data-testid="blog-detail" className="max-w-2xl p-6 m-6 bg-gray-900 rounded-xl border-2 border-gray-600">
      <h3 data-testid="blog-title" className="font-bold mb-4">{blog.title}</h3>
      <p data-testid="blog-author">Author: {blog.author}</p>
      <p>URL: {blog.url}</p>
      <p>Likes: {blog.likes}</p>
      <div className="flex gap-4">
        <form action={addBlogLike}>
          <input type="hidden" name="id" value={blog.id} />
          <button type="submit" className="bg-gray-600 hover:bg-green-500 px-3 py-1 mt-2 rounded text-sm">
            Like
          </button>
        </form>
        <form action={addToReadingList}>
          <input type="hidden" name="blogId" value={blog.id} />
          {canAddToList ?
            <button type="submit" data-testid="add-to-reading-list-button" className="bg-gray-600 hover:bg-green-500 px-3 py-1 mt-2 rounded text-sm">
              Add to reading list
            </button>
          : null}
        </form>
      </div>
    </div>
  )
}

export default BlogPage