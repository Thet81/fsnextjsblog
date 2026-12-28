
import Link from "next/link";
import { getBlogs } from "../services/blogs";

const blog = () => {
    const blogs = getBlogs().sort((a,b) => b.likes - a.likes)
    
    return (
        <div>
            <h2>All blogs</h2>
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

export default blog;

