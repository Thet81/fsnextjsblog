
import { getBlogs } from "../services/blogs";

const blog = () => {
    const blogs = getBlogs()
    
    return (
        <div>
            <h2>All blogs</h2>
            {
                blogs.map(blog => {
                    return (
                        <div key={blog.id}>
                            {blog.title}
                        </div>
                    )
                })
            }
        </div>
    )
}

export default blog;

