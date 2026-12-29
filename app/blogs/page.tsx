
import Link from "next/link";
import { getBlogs } from "../services/blogs";
import { getSearchTerm } from "../actions/blogs";
import { Suspense } from "react";

const Blogs = ({searchParams}: {
    searchParams : Promise<{search: string}>
}) => {
    <Suspense fallback={<p>Loading.....</p>}>
        <BlogContent searchParams={searchParams}/>
    </Suspense>
}

const BlogContent = async ({
    searchParams
}: {
    searchParams : Promise<{search : string}>
}) => {
    
    const {search} = await searchParams
    console.log("search term is ", search)
    // const blogs = getBlogs().sort((a,b) => b.likes - a.likes)
    const blogs = search ?
        getBlogs().filter(blog => blog.title.includes(search))
        : getBlogs().sort((a,b) => b.likes - a.likes)

    return (
        <div>
            <h2>All blogs</h2>
            <form action={getSearchTerm}>
                <input type="text" name="term" placeholder="Input Search Term"/>
                <button type="submit">Search</button>
            </form>
            {
                blogs.map(blog => {
                    return (
                        <div key={blog.id}>
                            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default BlogContent;

