document.addEventListener("DOMContentLoaded", () => {
  let postId = document.querySelector("#postId");
  let deletePost = document.querySelector("#deletePost");
  let errormessage = document.querySelector("#errormessage");
  let successmessage = document.querySelector("#successmessage");

  function setLoading() {
    deletePost.disabled = true;
    deletePost.innerHTML = `<div class="spinner" id="spinner"></div>`;
  }

  function resetButton() {
    deletePost.disabled = false;
    deletePost.innerHTML = "Delete Post";
  }

  deletePost.addEventListener("click", async () => {
    const id = postId.value.trim();

    errormessage.style.display = "none";
    successmessage.style.display = "none";

    if (!id) {
      errormessage.textContent = "Post ID is required.";
      errormessage.style.display = "block";
      return;
    }

    setLoading();

    try {
      const response = await fetch(`http://127.0.0.1:5000/api/blog/delete_post/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });

      const data = await response.json();

      if (data.success) {
        successmessage.textContent = "Post deleted successfully!";
        successmessage.style.display = "block";
        postId.value = "";
      } else {
        errormessage.textContent = data.message || "Delete failed.";
        errormessage.style.display = "block";
      }
    } catch (err) {
      console.error("Error deleting post:", err);
      errormessage.textContent = "Something went wrong.";
      errormessage.style.display = "block";
    } finally {
      resetButton();
    }
  });
});
