
import { notFound } from "next/navigation";
import { getBlogById } from "@/app/services/blogs";

const Blog = async ({params} : {params : Promise<{id : string}>}) => {
    const {id} = await params

    const blog = getBlogById(Number(id))

    if (!blog) {
        notFound()
    }

    return (
        <div>
            {blog.title}
        </div>
    )
}

export default Blog