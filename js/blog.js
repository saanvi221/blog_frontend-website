let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

let params = new URLSearchParams(window.location.search);
let id = params.get("id");

let blog = blogs.find(b => b.id == id);

let container = document.getElementById("blogDetails");

if(blog){
    container.innerHTML = `
    
    <div class="blog-header text-center">
        <span class="badge bg-dark">${blog.category}</span>
        <h1 class="blog-title">${blog.title}</h1>
        <p class="blog-date">${blog.created_at || ""}</p>
    </div>

    ${blog.image ? `
    <div class="blog-image text-center my-4">
        <img src="${blog.image}">
    </div>` : ""}

    <div class="blog-content">
        <p>${blog.content}</p>
    </div>

    `;
} else {
    container.innerHTML = "<h3 class='text-center'>Blog not found</h3>";
}