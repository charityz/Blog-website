
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const container = document.querySelector("#posts-container");

  if (!container) return; // Exit if not on home page

  fetch("http://127.0.0.1:5000/api/blog/posts") // Adjust API URL if needed
    .then(res => res.json())
    .then(data => {
      if (!data.success) {
        container.innerHTML = `<p>Failed to load posts.</p>`;
        return;
      }

      container.innerHTML = "";

      data.posts.forEach(post => {
        const isOwner = currentUser && currentUser.id === post.author_id;

        const postDiv = document.createElement("div");
        postDiv.className = "post";

        postDiv.innerHTML = `
          <h2>${post.title}</h2>
          <p><small>By ${post.author_name} on ${post.date}</small></p>
          ${post.image ? `<img src="${post.image}" alt="Post Image" />` : ""}
          <p>${post.content.substring(0, 150)}...</p>
          <div class="post-actions">
            <a href="view_post.html?id=${post.id}">Read More</a>
            ${isOwner ? `
              <button class="edit-btn" data-id="${post.id}">✏️</button>
              <button class="delete-btn" data-id="${post.id}">🗑️</button>
            ` : ""}
          </div>
        `;

        container.appendChild(postDiv);
      });

      // Handle delete
      document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const postId = btn.getAttribute("data-id");
          if (confirm("Are you sure you want to delete this post?")) {
            fetch(`http://127.0.0.1:5000/api/posts/${postId}`, {
              method: "DELETE",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                user_id: currentUser.id
              })
            })
              .then(res => res.json())
              .then(result => {
                if (result.success) {
                  alert("Post deleted successfully.");
                  location.reload();
                } else {
                  alert(result.message);
                }
              });
          }
        });
      });

      // Handle edit
      document.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const postId = btn.getAttribute("data-id");
          window.location.href = `edit_post.html?id=${postId}`;
        });
      });
    })
    .catch(err => {
      console.error("Error loading posts:", err);
      container.innerHTML = `<p>Error loading posts.</p>`;
    });
});

