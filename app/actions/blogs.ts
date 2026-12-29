"use server"
import { addBlog,giveLike } from "../services/blogs"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"

export const addNewBlog = async (formData : FormData) => {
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
    revalidatePath("/blogs")
    redirect("/blogs")
}

export const giveLikeById = async (formData : FormData) => {
    const id = Number(formData.get("id"))
    giveLike(id)
    revalidatePath(`/blogs/${id}`)
    revalidatePath("/blogs")
}

export const getSearchTerm = async (formData : FormData) => {
    const searchTerm = formData.get("term")
    redirect(`/blogs?search=${searchTerm}`)
}