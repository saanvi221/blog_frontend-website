let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

const blogContainer = document.querySelector("#blogs .row");

function loadBlogs() {
    blogContainer.innerHTML = "";

    blogs.forEach(blog => {
        blogContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card">

                ${blog.image ? `<img src="${blog.image}">` : ""}

                <div class="card-body">
                    <span class="badge bg-dark">${blog.category}</span>

                    <h5>${blog.title}</h5>

                    <p class="small text-muted">${blog.created_at || ""}</p>

                    <p>${blog.content.substring(0,80)}...</p>

                    
                    <a href="blog.html?id=${blog.id}" class="btn btn-dark btn-sm">
                        Read More
                    </a>

                </div>
            </div>
        </div>
        `;
    });
}

loadBlogs();


//  SEARCH
document.getElementById("searchBlog").addEventListener("input", function() {
    let value = this.value.toLowerCase();

    let filtered = blogs.filter(b =>
        b.title.toLowerCase().includes(value) ||
        b.category.toLowerCase().includes(value)
    );

    displayFiltered(filtered);
});


//  DISPLAY FILTERED
function displayFiltered(filteredBlogs) {
    blogContainer.innerHTML = "";

    filteredBlogs.forEach(blog => {
        blogContainer.innerHTML += `
        <div class="col-md-4">
            <div class="card">

                ${blog.image ? `<img src="${blog.image}">` : ""}

                <div class="card-body">

                    <h5>${blog.title}</h5>

                    <p>${blog.content.substring(0,80)}...</p>

                    <!-- ✅ ALSO ADD HERE -->
                    <a href="blog.html?id=${blog.id}" class="btn btn-dark btn-sm">
                        Read More
                    </a>

                </div>
            </div>
        </div>
        `;
    });
}