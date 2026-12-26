
import { notFound } from "next/navigation";
import { getBlogById } from "@/app/services/blogs";
import { Suspense } from "react";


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
        {blog.title}
        {" "}
        by
        {" "}
        {blog.author}
       </div>
    )
}

export default BlogContent