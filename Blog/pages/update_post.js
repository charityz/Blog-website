document.addEventListener("DOMContentLoaded", () => {
  let postIdInput = document.querySelector("#postId");
  let postTitle = document.querySelector("#postTitle");
  let postContent = document.querySelector("#postContent");
  let updatePostBtn = document.querySelector("#updatePost");
  let errormessage = document.querySelector("#errormessage");
  let successmessage = document.querySelector("#successmessage");

  let currentUser = JSON.parse(localStorage.getItem("user"));

  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get("id");

  if (!postId || !currentUser) {
    errormessage.textContent = "Invalid or missing post/user.";
    errormessage.style.display = "block";
    return;
  }

  function setLoading() {
    updatePostBtn.disabled = true;
    updatePostBtn.innerHTML = `<div class="spinner" id="spinner"></div>`;
  }

  function resetButton() {
    updatePostBtn.disabled = false;
    updatePostBtn.innerHTML = "Update Post";
  }

  
  fetch(`http://127.0.0.1:5000/api/posts/${postId}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        postTitle.value = data.post.title;
        postContent.value = data.post.content;
        postIdInput.value = postId;
      } else {
        errormessage.textContent = "Post not found.";
        errormessage.style.display = "block";
      }
    })
    .catch(err => {
      console.error("Error loading post:", err);
      errormessage.textContent = "Failed to load post.";
      errormessage.style.display = "block";
    });

  updatePostBtn.addEventListener("click", async () => {
    const title = postTitle.value.trim();
    const content = postContent.value.trim();

    errormessage.style.display = "none";
    successmessage.style.display = "none";

    if (!title || !content) {
      errormessage.textContent = "Please fill in all fields.";
      errormessage.style.display = "block";
      return;
    }

    setLoading();

    try {
      const response = await fetch(`http://127.0.0.1:5000/api/blog/update_post/${postId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          content,
          user_id: currentUser.id
        })
      });

      const data = await response.json();

      if (data.success) {
        successmessage.textContent = "Post updated successfully!";
        successmessage.style.display = "block";
        setTimeout(() => window.location.href = "user_dashboard.html", 2000);
      } else {
        errormessage.textContent = data.message || "Update failed.";
        errormessage.style.display = "block";
      }
    } catch (err) {
      console.error("Error updating post:", err);
      errormessage.textContent = "Something went wrong.";
      errormessage.style.display = "block";
    } finally {
      resetButton();
    }
  });
});




















// document.addEventListener("DOMContentLoaded", () => {
//   let postId = document.querySelector("#postId");
//   let postTitle = document.querySelector("#postTitle");
//   let postContent = document.querySelector("#postContent");
//   let updatePost = document.querySelector("#updatePost");
//   let errormessage = document.querySelector("#errormessage");
//   let successmessage = document.querySelector("#successmessage");

//   function setLoading() {
//     updatePost.disabled = true;
//     updatePost.innerHTML = `<div class="spinner" id="spinner"></div>`;
//   }

//   function resetButton() {
//     updatePost.disabled = false;
//     updatePost.innerHTML = "Update Post";
//   }

//   updatePost.addEventListener("click", async () => {
//     const id = postId.value.trim();
//     const title = postTitle.value.trim();
//     const content = postContent.value.trim();

//     errormessage.style.display = "none";
//     successmessage.style.display = "none";

//     if (!id || !title || !content) {
//       errormessage.textContent = "Please fill in all fields.";
//       errormessage.style.display = "block";
//       successmessage.style.display = "none";
//       resetButton()
//       setTimeout(() => (errormessage.style.display = "none"), 3000);
//       return;
//     }

//     setLoading();

//     try {
//       const response = await fetch(`http://127.0.0.1:5000/api/blog/update_post/${id}`, {
//         method: "PUT",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ title, content }),
//       });

//       const data = await response.json();

//       if (data.success) {
//         successmessage.textContent = "Post updated successfully!";
//         successmessage.style.display = "block";
//         postId.value = "";
//         postTitle.value = "";
//         postContent.value = "";
//         clearPost();
//         resetButton()
//         setTimeout(() => (successmessage.style.display = "none"), 3000);
//       } else {
//         errormessage.textContent = data.message || "Update failed.";
//         errormessage.style.display = "block";
//         successmessage.style.display = "none";
//       }
//     } catch (err) {
//       console.error("Error updating post:", err);
//       errormessage.textContent = "Something went wrong.";
//       errormessage.style.display = "block";
//     } finally {
//       resetButton();
//     }
//   });
// });
