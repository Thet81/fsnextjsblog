
import { addNewBlog } from "@/app/actions/blogs"

const NewNote = () => {
    return (
        <div>
            <h2>New Blog</h2>
            <form action={addNewBlog}>
                <div>
                    <label>
                        title 
                        <input type="text" name="title"/>
                    </label>
                </div>
                 <div>
                    <label>
                        author 
                        <input type="text" name="author"/>
                    </label>
                </div>
                 <div>
                    <label>
                        url 
                        <input type="text" name="url"/>
                    </label>
                </div>
                <div>
                    <button type="submit">Add Blog</button>
                </div>
            </form>
        </div>
    )
}

export default NewNote