
import { notFound } from "next/navigation";
import { getBlogById } from "@/app/services/blogs";
import { Suspense } from "react";
import { giveLikeById } from "@/app/actions/blogs";

const BlogContent = ({params} : {params : Promise<{ id : string }>}) => {
    return (
        <Suspense fallback={<p>Loading....</p>}>
            <BlogPage params={params}/>
        </Suspense>
    )
}
const BlogPage = async ({params}: {params : Promise<{id : string}>}) => {
    const {id} = await params
    const blog = await getBlogById(Number(id))

    if (!blog) {
        notFound()
    }

    return (
       <div>
        <h3>{blog.title} by <em>{blog.author}</em></h3>
        <p>Likes {blog.likes}</p>
        <form action={giveLikeById}>
            <input type="hidden" value={blog.id} name="id"/>
            <button type="submit">
                Like
            </button>
        </form>
       </div>
    )
}

export default BlogContent