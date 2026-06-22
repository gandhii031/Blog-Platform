let currentUser = "";

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function login() {

    const username = document.getElementById("username").value;

    if(username === ""){
        alert("Enter username");
        return;
    }

    currentUser = username;

    alert("Logged in as " + currentUser);
}

function createPost() {

    if(currentUser === ""){
        alert("Login first");
        return;
    }

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if(title === "" || content === ""){
        alert("Fill all fields");
        return;
    }

    const post = {
        id: Date.now(),
        author: currentUser,
        title,
        content,
        comments:[]
    };

    posts.push(post);

    savePosts();

    document.getElementById("title").value="";
    document.getElementById("content").value="";

    displayPosts();
}

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function deletePost(id){

    posts = posts.filter(post => post.id !== id);

    savePosts();

    displayPosts();
}

function editPost(id){

    const post = posts.find(post => post.id === id);

    const newTitle = prompt("Edit Title", post.title);
    const newContent = prompt("Edit Content", post.content);

    if(newTitle && newContent){

        post.title = newTitle;
        post.content = newContent;

        savePosts();

        displayPosts();
    }
}

function addComment(id){

    if(currentUser === ""){
        alert("Login first");
        return;
    }

    const input = document.getElementById(`comment-${id}`);

    const text = input.value;

    if(text === "") return;

    const post = posts.find(post => post.id === id);

    post.comments.push({
        user: currentUser,
        text:text
    });

    savePosts();

    displayPosts();
}

function displayPosts(){

    const postContainer = document.getElementById("posts");

    postContainer.innerHTML = "";

    posts.reverse().forEach(post => {

        const div = document.createElement("div");

        div.classList.add("post");

        let commentsHTML = "";

        post.comments.forEach(comment => {

            commentsHTML += `
                <div class="comment">
                    <strong>${comment.user}</strong> :
                    ${comment.text}
                </div>
            `;
        });

        div.innerHTML = `
            <h2>${post.title}</h2>

            <p><strong>Author:</strong> ${post.author}</p>

            <p>${post.content}</p>

            <button onclick="editPost(${post.id})">
                Edit
            </button>

            <button onclick="deletePost(${post.id})">
                Delete
            </button>

            <div class="comment-box">

                <h3>Comments</h3>

                ${commentsHTML}

                <input
                type="text"
                id="comment-${post.id}"
                placeholder="Write a comment">

                <button onclick="addComment(${post.id})">
                    Add Comment
                </button>

            </div>
        `;

        postContainer.appendChild(div);
    });
}

displayPosts();
