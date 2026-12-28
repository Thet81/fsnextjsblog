
type Blogs = {
    id ?: number
    title : string,
    author : string,
    url : string,
    likes : number
}

const blogs : Blogs[] = [
    {
        id : 1, 
        title : "Nextjs is cool",
        author : "James",
        url : "http://james.com",
        likes : 2
    },
    {
        id : 2,
        title : "What a great day",
        author : "John",
        url : "http://john.com",
        likes : 0
    }
]

let id = 3

export const getBlogs = () =>{
    return blogs
}


export const addBlog = ({title,author,url,likes} : Blogs) => {
    blogs.push({id : id ++,title,author,url,likes})
}

const getById = (id) => {
    return blogs.find(blog => blog.id === id)
}
export const getBlogById =  (id : number) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const blog = getById(id)
            resolve(blog)
        },2000)
    })
}

export const giveLike = (id) => {
    const blog = blogs.find(blog => blog.id === id);
    blog.likes = blog?.likes + 1
}