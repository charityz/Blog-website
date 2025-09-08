document.addEventListener("DOMContentLoaded", () => {
  let postTitle = document.querySelector("#postTitle");
  let postContent = document.querySelector("#postContent");
  let submitPost = document.querySelector("#submitPost");
  let errormessage = document.querySelector("#errormessage");
  let successmessage = document.querySelector("#successmessage");
  

  function setLoading() {
    submitPost.disabled = true;
    submitPost.innerHTML = `<div class="spinner" id="spinner"></div>`;
}

  function resetButton() {
    submitPost.disabled = false;
    submitPost.innerHTML = "Create Post";
}

  function clearPost(){
    postTitle.value = "";
    postContent.value = "";
}


  submitPost.addEventListener("click", async () => {
    const title = postTitle.value.trim();
    const content = postContent.value.trim();

    setLoading()



    if (!title || !content) {
      errormessage.textContent = "Please fill in both title and content.";
      errormessage.style.display = "block";
      successmessage.style.display = "none";
      resetButton()
      setTimeout(() => (errormessage.style.display = "none"), 3000);
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.username) {
      errormessage.textContent = "User not logged in.";
      errormessage.style.color = "red";
      return;
    }
    

    try {
      const response = await fetch(`http://127.0.0.1:5000/api/blog/create_post/${user.username}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      const data = await response.json();

      if (data.success) {
        successmessage.textContent = "Post created successfully!";
        successmessage.style.display = "block";
        errormessage.style.display = "none";
        clearPost();
        resetButton()
        setTimeout(() => (successmessage.style.display = "none"), 3000);
      } else {
        errormessage.textContent = data.message || "Failed to create post.";
        errormessage.style.display = "block";
        successmessage.style.display = "none";
      }
    } catch (err) {
      console.error("Error creating post:", err);
      errormessage.textContent = "Something went wrong.";
      errormessage.style.color = "block";
      successmessage.style.color = "none";  
      setTimeout(() => (errormessage.style.display = "none"), 3000);
    }finally {
      resetButton();

    }
    
  });
});
