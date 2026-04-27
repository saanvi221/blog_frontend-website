let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

const form = document.getElementById("blogForm");
const blogList = document.getElementById("blogList");

// SAVE BLOG
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let id = document.getElementById("blogId").value;
    let title = document.getElementById("title").value;
    let category = document.getElementById("category").value;
    let content = document.getElementById("content").value;
    let imageInput = document.getElementById("image");

    let reader = new FileReader();

    reader.onload = function() {

        let image = reader.result;

        if(id){
            blogs = blogs.map(b => b.id == id ? {id, title, category, content, image} : b);
        } else {
            blogs.push({
                id: Date.now(),
                title,
                category,
                content,
                image,
                created_at: new Date().toLocaleString()
            });
        }

        localStorage.setItem("blogs", JSON.stringify(blogs));

        form.reset();
        displayBlogs();
    };

    if(imageInput.files[0]){
        reader.readAsDataURL(imageInput.files[0]);
    } else {
        reader.onload();
    }
});

// DISPLAY BLOGS
function displayBlogs() {
    blogList.innerHTML = "";

    if(blogs.length === 0){
        blogList.innerHTML = "<p>No blogs added yet</p>";
        return;
    }

    blogs.forEach(blog => {
        blogList.innerHTML += `
        <div class="col-md-4">
            <div class="blog-admin-card">

                ${blog.image ? `<img src="${blog.image}" class="w-100 mb-2" style="border-radius:10px;">` : ""}

                <h5>${blog.title}</h5>
                <p class="small">${blog.category}</p>

                <div class="d-flex gap-2">
                    <button onclick="editBlog(${blog.id})" class="btn btn-warning btn-sm w-50">Edit</button>
                    <button onclick="deleteBlog(${blog.id})" class="btn btn-danger btn-sm w-50">Delete</button>
                </div>

            </div>
        </div>
        `;
    });
}

// DELETE
function deleteBlog(id){
    blogs = blogs.filter(b => b.id !== id);
    localStorage.setItem("blogs", JSON.stringify(blogs));
    displayBlogs();
}

// EDIT
function editBlog(id){
    let blog = blogs.find(b => b.id === id);

    document.getElementById("blogId").value = blog.id;
    document.getElementById("title").value = blog.title;
    document.getElementById("category").value = blog.category;
    document.getElementById("content").value = blog.content;
}

// INITIAL LOAD
displayBlogs();