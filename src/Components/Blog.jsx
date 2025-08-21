import { useContext } from "react"
import { postsContext } from "./Home"

function Blog(){
    const posts= useContext(postsContext)
    //console.log(posts)
    return(
        <>
        
        <h3>Blog Posts</h3>
        
        {posts.map( (post, index)=>(
            <div key={index}>
        <p>title: {post.title}</p>
        <p>date: {post.date}</p>
        <p>content: {post.content}</p>
        <img src={post.imageLink} alt="image post" />
        </div>
        ))}
        
        
        
        
        

        </>
    )
}
export default Blog