"use server"
import { addBlog } from "../services/blogs"

export const addNewBlog = (formData : FormData) => {
    const title = formData.get("title") as string
    const author = formData.get("author") as string
    const likes : number = 0
    const url = formData.get("url") as string
    const newBlog = {
        title,
        author,
        likes,
        url
    }
    addBlog(newBlog)
}