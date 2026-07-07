const API = "http://localhost:5000/api";


// Show username

document.getElementById("welcome").innerText =
"Hello, " + localStorage.getItem("name");



// Create Post

async function createPost(){

    const content =
    document.getElementById("content").value;


    const user =
    localStorage.getItem("userId");


    const res = await fetch(`${API}/posts`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            user,
            content

        })

    });


    const data = await res.json();


    alert("Post created");


    document.getElementById("content").value="";


    loadPosts();

}




// Load Posts

async function loadPosts(){


    const res =
    await fetch(`${API}/posts`);


    const posts =
    await res.json();



    const container =
    document.getElementById("posts");


    container.innerHTML="";



    posts.forEach(post=>{


        const div =
        document.createElement("div");


        div.className="post";



       div.innerHTML=`

<h3>
${post.user.name}
</h3>


<p>
${post.content}
</p>


<button onclick="likePost('${post._id}')">
❤️ ${post.likes.length}
</button>


<div class="comments">

<h4>Comments</h4>

<div id="comments-${post._id}">
Loading comments...
</div>


<input 
id="comment-${post._id}"
placeholder="Write a comment..."
>


<button onclick="addComment('${post._id}')">
Comment
</button>


</div>

`;


        container.appendChild(div);
        loadComments(post._id);


    });


}




// Like Post

async function likePost(id){


    await fetch(`${API}/posts/like/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            userId:localStorage.getItem("userId")

        })

    });


    loadPosts();

}




function logout(){

    localStorage.clear();

    window.location.href="login.html";

}

// Add Comment
async function addComment(postId){

    const text =
    document.getElementById(`comment-${postId}`).value;


    const user =
    localStorage.getItem("userId");


    await fetch(`${API}/comments`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            post:postId,
            user:user,
            text:text

        })

    });


    alert("Comment added");

    loadPosts();

}

// Load Comments
async function loadComments(postId){


    const res =
    await fetch(`${API}/comments/${postId}`);


    const comments =
    await res.json();



    const box =
    document.getElementById(`comments-${postId}`);



    box.innerHTML="";


    comments.forEach(comment=>{


        box.innerHTML += `

        <p>
        <b>${comment.user.name}</b>:
        ${comment.text}
        </p>

        `;


    });


}



loadPosts();