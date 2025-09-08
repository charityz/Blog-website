document.addEventListener("DOMContentLoaded", () => {
  const title = document.getElementById("post-title");
  const author = document.getElementById("post-author");
  const date = document.getElementById("post-date");
  const content = document.getElementById("post-content");
  const errorMsg = document.getElementById("error-message");
  const backButton = document.querySelector(".back-button")
  const params = new URLSearchParams(window.location.search);
  const postId = params.get("id");
 

  if (!postId) {
    errorMsg.textContent = "No post ID provided.";
    errorMsg.style.display = "block";
    return;
  }

  function handlebackButton(){
    window.location.href = "http://127.0.0.1:5500/Blog/pages/home.html";
  }

  backButton.addEventListener("click", handlebackButton)

  fetch(`http://127.0.0.1:5000/api/posts/${postId}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        title.textContent = data.post.title;
        author.textContent = `By ${data.post.author_name} (${data.post.author_email})`;
        date.textContent = `Posted on ${new Date(data.post.created_at).toLocaleString()}`;
        content.innerHTML = data.post.content;
      } else {
        errorMsg.textContent = data.message || "Post not found.";
        errorMsg.style.display = "block";
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      errorMsg.textContent = "Failed to load post.";
      errorMsg.style.display = "block";
    });
});
