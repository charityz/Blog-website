document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const logo = document.querySelector(".logo");
  const content = document.getElementById("dashboardContent");
  const container = document.querySelector("#posts-container");
  const modal = document.querySelector("#postModal");
  let createButton = document.querySelector("#createBtn");

  createButton.addEventListener("click", () => {
    window.location.href = "./create_post.html";
  });



  if (!currentUser || !container) return;

  if (logo) logo.textContent = `${currentUser.username}'s Dashboard`;
  if (content) {
    content.innerHTML = `
      <h2>Welcome, ${currentUser.name || currentUser.username}!</h2>
      <p>Select an action from the navbar above.</p>
    `;
  }

  fetch("http://127.0.0.1:5000/api/blog/posts")
    .then((res) => res.json())
    .then((data) => {
      if (!data.success) {
        container.innerHTML = `<p>Failed to load posts.</p>`;
        return;
      }

      console.table(data);
      const posts = data.posts;
      if (posts.length === 0) {
        container.innerHTML = `<p>No posts found.</p>`;
        return;
      }

      let showPosts = posts
        .map((post) => {
          console.log(post);
          const isOwner = currentUser.id === post.author_id;

          return `
          <div class="post" data-id="${post.id}">
            <h2>${post.title}</h2>
            <img src=${post?.image_url}  alt=${post.author_name}/>
            <p><small>By ${post.author_name} on ${new Date(
            post.date
          ).toLocaleString()}</small></p>
            <p>${post.content.substring(0, 150)}...</p>

            <div class="post-actions">
              ${
                isOwner
                  ? `
                <button class="edit-btn" data-id="${post.id}">✏️</button>
                <button class="delete-btn" data-id="${post.id}">🗑️</button>
              `
                  : ""
              }
              <button class="readMoreBtn" 
                data-title="${post.title}" 
                data-author="${post.author_name}" 
                data-date="${new Date(post.date).toLocaleString()}" 
                data-content="${post.content}">
                Read More
              </button>
            </div>
          </div>
        `;
        })
        .join("");

      container.innerHTML = showPosts;

      // 🔍 Read More Pop-up
      document.addEventListener("click", (e) => {
        // if (e.target.classList.contains("readMoreBtn")) {
        //   const btn = e.target;
        //   document.querySelector("#modalTitle").textContent = btn.dataset.title;
        //   document.querySelector(
        //     "#modalAuthorDate"
        //   ).textContent = `By  ${btn.dataset.author} on ${btn.dataset.date}`;
        //   document.querySelector("#modalContent").textContent =
        //     btn.dataset.content;
        //   modal.style.display = "block";
        // }
        if (e.target.classList.contains("readMoreBtn")) {
    const index = e.target.dataset.index;
    const post = allpopUpPosts[index] || allPosts[index];
    document.querySelector("#modalTitle").textContent = post.title;
    document.querySelector(
      "#modalAuthorDate"
    ).textContent = `By ${post.author_name} on ${post.date}`;
    document.querySelector("#modalContent").textContent = post.content;
    document.querySelector("#postModal").style.display = "block";
  }
      });

      // ❌ Close Modal
      document.querySelector("#closeModal").addEventListener("click", () => {
        modal.style.display = "none";
      });

      // About us Modal
      let aboutUsBtn = document.querySelector("#about-us");
      aboutUsBtn.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "./about_us.html";
      });

      // 🗑️ Delete Post
      document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const postId = btn.dataset.id;
          if (confirm("Are you sure you want to delete this post?")) {
            fetch(`http://127.0.0.1:5000/api/posts/${postId}`, {
              method: "DELETE",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ user_id: currentUser.id }),
            })
              .then((res) => res.json())
              .then((result) => {
                if (result.success) {
                  alert("Post deleted successfully.");
                  location.reload();
                } else {
                  alert(result.message || "Failed to delete post.");
                }
              });
          }
        });
      });

      // ✏️ Edit Post
      document.querySelectorAll(".edit-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const postId = btn.dataset.id;
          window.location.href = `update_post.html?id=${postId}`;
        });
      });
    })
    .catch((err) => {
      console.error("Error loading posts:", err);
      container.innerHTML = `<p style="color:red;">Error loading posts.</p>`;
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const logoutBtn = document.querySelector("#logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();

      // Clear user data from localStorage
      localStorage.removeItem("user");

      // Optional: Add a short delay or feedback
      alert("You have been logged out.");

      // Redirect to homepage
      window.location.href = "home.html"; // change this to your homepage filename
    });
  }
});

// Search Bar Logic
let postPopup = document.querySelector("#postPopupOverlay");
const searchInput = document.querySelector("#searchInput");
const postsContainer = document.querySelector("#posts-container");
const searchBtn = document.querySelector(".search-btn");

searchBtn.addEventListener("click", handleSearch);

let closeIcon = document.querySelector(".close-popup");

closeIcon.addEventListener("click", (e) => {
  e.preventDefault();
  postPopup.style.display = "none";
});

let allpopUpPosts = [];

async function handleSearch(e) {
  postPopup.style.display = "none";
  let postPopUpContainer = document.querySelector("#popup-posts-container");

  let messageShow = document.querySelector(".messageShow");
  e.preventDefault();
  searchBtn.innerHTML = `<div class="loader"></div>`;
  let query = searchInput.value;
  query = query.replace(" ", "+");
  try {
    let url = `http://127.0.0.1:5000/api/blog/search?q=${query}`;
    // console.log(url)
    let start = performance.now();
    const response = await fetch(url);
    let data = await response.json();
    let end = performance.now();
    let duration = parseInt(end - start);
    console.log("start, end: ", start, end);
    console.log(`Calculation took ${duration} ms`);

    let { message, posts: popupPosts } = data;
    allpopUpPosts = popupPosts;
    postPopup.style.display = "none";

    if (data.success) {
      setTimeout(() => {
        postPopup.style.display = "flex";
        searchInput.value = "";
        searchBtn.innerHTML = `🔍`;
      }, duration);

      // messageShow.textContent = "";

      messageShow.textContent = message;

      let allPosts = document.querySelector(".all-posts");

      postPopUpContainer.append(messageShow);

      allPosts.innerHTML = "";
      popupPosts.map((post, index) => {
        // console.table(post);
        allPosts.innerHTML += `
         <div class="dailytales-card">
    <div class="dailytales-header">
      <h2 data-title='${post.title}'>${post.title}</h2>
      <span>${post.date}</span>
    </div>
    <p class="dailytales-author">✍️ ${post.author_name}</p>
    <p class="dailytales-snippet">${post.content.slice(0, 150)}...</p>
    <div class="dailytales-actions">
      <button class="readMoreBtn" data-index="${index}">Read More →</button>
    </div>
  </div>
      
    `;
      });
      postPopUpContainer.append(allPosts);
    } else {
      alert(message);
      searchInput.value = "";
      searchBtn.innerHTML = `🔍`;
      console.log(data);
    }
  } catch (error) {
    if (error) {
      console.error(error);
      alert(
        `Failed to get ${query} from server, check your internet connection`
      );
      searchInput.value = "";
      searchBtn.innerHTML = `🔍`;
    }
  }
}

// document.addEventListener("DOMContentLoaded", () => {
//   const currentUser = JSON.parse(localStorage.getItem("user"));

//   if (!currentUser || !currentUser.username) {
//     window.location.href = "home.html";
//     return;
//   }

//   // Navigation button handlers
//   document.querySelector("#createBtn")?.addEventListener("click", () => {
//     window.location.href = "create_post.html";
//   });

//   document.querySelector("#logoutBtn")?.addEventListener("click", () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("loggedIn");
//     alert("You have logged out successfully.");
//     window.location.href = "home.html";
//   });

//   // === Load Posts using map ===
//   if (!container || !modal || !modalContent) return;

//   fetch("http://127.0.0.1:5000/api/blog/posts")
//     .then(res => res.json())
//     .then(data => {
//       if (!data.success) {
//         container.innerHTML = `<p>Failed to load posts.</p>`;
//         return;
//       }

//       const posts = data.posts;
//       if (posts.length === 0) {
//         container.innerHTML = `<p>No posts found.</p>`;
//         return;
//       }

//       const showPosts = posts.map(post => {
//         const isOwner = currentUser && String(currentUser.id) === String(post.author_id);

//         return `
//           <div class="post"
//             data-post-id="${post.id}"
//             data-author-id="${post.author_id}"
//             data-post-email="${post.author_email}"
//             data-post-name="${post.author_name}"
//             data-post-content="${post.content}"
//             data-post-date="${post.date}"
//             data-post-title="${post.title}">

//             <h2>${post.title}</h2>
//             <p><small>By ${post.author_name} on ${post.date}</small></p>
//             ${post.image ? `<img src="${post.image}" alt="Post Image" />` : ""}
//             <p>${post.content.substring(0, 150)}...</p>
//             <div class="post-actions">
//               ${isOwner ? `
//                 <button class="edit-btn" data-id="${post.id}">✏️ Edit</button>
//                 <button class="delete-btn" data-id="${post.id}">🗑️ Delete</button>
//               ` : ""}
//             </div>
//           </div>
//         `;
//       }).join(""); // Join mapped items into a string

//       container.innerHTML = showPosts;

//       // Handle Delete Button
//       document.querySelectorAll(".delete-btn").forEach(btn => {
//         btn.addEventListener("click", () => {
//           const postId = btn.getAttribute("data-id");
//           if (confirm("Are you sure you want to delete this post?")) {
//             fetch(`http://127.0.0.1:5000/api/posts/${postId}`, {
//               method: "DELETE",
//               headers: {
//                 "Content-Type": "application/json"
//               },
//               body: JSON.stringify({ user_id: currentUser.id })
//             })
//               .then(res => res.json())
//               .then(result => {
//                 if (result.success) {
//                   alert("Post deleted.");
//                   location.reload();
//                 } else {
//                   alert(result.message);
//                 }
//               });
//           }
//         });
//       });

//       // Handle Edit Button
//       document.querySelectorAll(".edit-btn").forEach(btn => {
//         btn.addEventListener("click", () => {
//           const postId = btn.getAttribute("data-id");
//           window.location.href = `edit_post.html?id=${postId}`;
//         });
//       });
//     })
//     .catch(err => {
//       console.error("Error loading posts:", err);
//       container.innerHTML = `<p style="color:red;">Error loading posts.</p>`;
//     });
// });

// document.addEventListener("DOMContentLoaded", () => {
//   const currentUser = JSON.parse(localStorage.getItem("user"));
//   const container = document.querySelector("#posts-container");

//   if (!container) return;

//   fetch("http://127.0.0.1:5000/api/blog/posts")
//     .then(res => res.json())
//     .then(data => {
//       if (!data.success) {
//         container.innerHTML = `<p>Failed to load posts.</p>`;
//         return;
//       }

//       const posts = data.posts;
//       if (posts.length === 0) {
//         container.innerHTML = `<p>No posts found.</p>`;
//         return;
//       }

//       let showPosts = "";

//       posts.map(post => {
//         const isOwner = currentUser && currentUser.id === post.author_id;

//         showPosts += `
//           <div class="post"
//               data-post-id="${post.id}"
//               data-post-email="${post.author_email}"
//               data-post-name="${post.author_name}"
//               data-post-content="${post.content}"
//               data-post-date="${post.date}"
//               data-post-title="${post.title}">

//             <h2>${post.title}</h2>
//             <p><small>By ${post.author_name} on ${post.date}</small></p>
//             ${post.image ? `<img src="${post.image}" alt="Post Image" />` : ""}
//             <p>${post.content.substring(0, 150)}...</p>
//             <div class="post-actions">
//               <a href="view_post.html?id=${post.id}">Read More</a>
//               ${isOwner ? `
//                 <button class="edit-btn" data-id="${post.id}">✏️</button>
//                 <button class="delete-btn" data-id="${post.id}">🗑️</button>
//               ` : ""}
//             </div>
//           </div>
//         `;
//       });

//       container.innerHTML = showPosts;

//       // Bind delete buttons
//       document.querySelectorAll(".delete-btn").forEach(btn => {
//         btn.addEventListener("click", () => {
//           const postId = btn.getAttribute("data-id");
//           if (confirm("Are you sure you want to delete this post?")) {
//             fetch(`http://127.0.0.1:5000/api/posts/${postId}`, {
//               method: "DELETE",
//               headers: {
//                 "Content-Type": "application/json"
//               },
//               body: JSON.stringify({
//                 user_id: currentUser.id
//               })
//             })
//               .then(res => res.json())
//               .then(result => {
//                 if (result.success) {
//                   alert("Post deleted successfully.");
//                   location.reload();
//                 } else {
//                   alert(result.message);
//                 }
//               });
//           }
//         });
//       });

//       // Bind edit buttons
//       document.querySelectorAll(".edit-btn").forEach(btn => {
//         btn.addEventListener("click", () => {
//           const postId = btn.getAttribute("data-id");
//           window.location.href = `edit_post.html?id=${postId}`;
//         });
//       });
//     })
//     .catch(err => {
//       console.error("Error loading posts:", err);
//       container.innerHTML = `<p style="color:red;">Error loading posts.</p>`;
//     });
// });
