import { eq } from "drizzle-orm"
import { db } from "../../db"
import { users, blogs } from "../../db/schema"

export const getUsers = async () => {
  const result = await db.query.users.findMany()
  console.log("getUsers fetched:", result.length, result.map((u) => u.username))
  return result
}

export const getUserWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  })
}

export const getUserByToken = async (token: string) => {
  return db.query.users.findFirst({
    where: eq(users.token, token),
  })
}