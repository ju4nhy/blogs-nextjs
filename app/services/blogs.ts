import { and, eq, desc, ilike, sql } from "drizzle-orm"
import { db } from "../../db"
import { blogs, readingList } from "../../db/schema"
import { getCurrentUser } from "./session"

export const getBlogs = async (filter?: string) => {
  const searchFilter = filter?.trim().toLowerCase() ?? ""

  return db.query.blogs.findMany({
    where: ilike(blogs.title, `%${searchFilter}%`),
    orderBy: desc(blogs.likes),
  })
}

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  })
}

export const getReadingList = async(userId: number) => {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
  })
}

export const addBlog = async (title: string, author: string, url: string, likes: number) => {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("Not logged in")
  }

  const [newBlog] = await db.insert(blogs).values({ title, author, url, likes, userId: user.id }).returning({ id: blogs.id})
  await db.insert(readingList).values({ userId: user.id, blogId: newBlog.id }) 
}

export const addLike = async (id: number) => {
  await db
    .update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, id))
}

export const addBlogToReadingList = async (userId: number, blogId: number) => {
  await db.insert(readingList).values({ userId, blogId}).onConflictDoNothing()
}

export const isInReadingList = async (userId: number, blogId: number) => {
  const row = await db.query.readingList.findFirst({
    where: and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)),
  })
  return !!row
}

export const markAsRead = async (userId: number, readingListId: number, read: boolean) => {
  await db
    .update(readingList)
    .set({ read })
    .where(and(eq(readingList.id, readingListId), eq(readingList.userId, userId)))
}

export const markAsUnread = async (userId: number, readingListId: number, read: boolean) => {
  await db
    .update(readingList)
    .set({ read })
    .where(and(eq(readingList.id, readingListId), eq(readingList.userId, userId)))
}