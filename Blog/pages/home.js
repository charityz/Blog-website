// Registration logic
let registerLink = document.querySelector("#registerLink");
let loginLink = document.querySelector("#loginLink");
let getStartedLink = document.querySelector("#get-btn");
let registerPopup = document.querySelector("#registerModal");
let loginPopup = document.querySelector("#loginModal");
let closeRegister = document.querySelector("#closeRegister");
let closeLogin = document.querySelector("#closeLogin");
let closeGetStartedLink = document.querySelector("#closeGetStartedLink");
let registerButton = document.querySelector(".modalFormReg");
let searchBtn = document.querySelector(".search-btn");

let fullName = document.querySelector("#fullName");
let email = document.querySelector("#email");
let username = document.querySelector("#username");
let password = document.querySelector("#password");
let phone_number = document.querySelector("#phone_number");
let address = document.querySelector("#address");
let date_of_birth = document.querySelector("#date_of_birth");

let errorMessage = document.querySelector("#errorMessage");
let successMessage = document.querySelector("#successMessage");
let loginErrorMessage = document.querySelector("#loginErrorMessage");
let loginSuccessMessage = document.querySelector("#loginSuccessMessage");

errorMessage.style.display = "none";
successMessage.style.display = "none";

function showModal(popup) {
  popup.style.display = "block";
}
function hideModal(popup) {
  popup.style.display = "none";
}

loginLink.addEventListener("click", () => showModal(loginPopup));
closeLogin.addEventListener("click", () => hideModal(loginPopup));
registerLink.addEventListener("click", () => showModal(registerPopup));
getStartedLink.addEventListener("click", () => showModal(registerPopup));
closeRegister.addEventListener("click", () => hideModal(registerPopup));
closeGetStartedLink.addEventListener("click", () => hideModal(registerPopup));

// const imageUrl = post.image_url || `https://picsum.photos/seed/${post._id}/600/300`;
// Loading and reset feedback
function setLoading() {
  registerButton.disabled = true;
  registerButton.innerHTML = `<div class="spinner" id="spinner"></div>`;
}

function resetButton() {
  registerButton.disabled = false;
  registerButton.innerHTML = "Register";
}

// Register user handler
registerButton.addEventListener("click", async (e) => {
  e.preventDefault();

  setLoading();

  if (
    !fullName.value.trim() ||
    !email.value.trim() ||
    !username.value.trim() ||
    !password.value.trim() ||
    !phone_number.value.trim() ||
    !address.value.trim() ||
    !date_of_birth.value.trim()
  ) {
    errorMessage.textContent = "Please fill in all fields.";
    errorMessage.style.display = "block";
    successMessage.style.display = "none";
    resetButton();
    setTimeout(() => (errorMessage.style.display = "none"), 3000);
    return;
  }

  const emailPattern = /^[^@]+@[^@]+\.[^@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    errorMessage.textContent = "Invalid email format.";
    errorMessage.style.display = "block";
    resetButton();
    return;
  }

  const phonePattern = /^\+?\d{10,15}$/;
  if (!phonePattern.test(phone_number.value.trim())) {
    errorMessage.textContent = "Invalid phone number.";
    errorMessage.style.display = "block";
    resetButton();
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:5000/api/blog/register/user",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.value.trim(),
          email: email.value.trim(),
          username: username.value.trim(),
          password: password.value.trim(),
          phone_number: phone_number.value.trim(),
          address: address.value.trim(),
          date_of_birth: date_of_birth.value.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      errorMessage.textContent = data.message || "Registration failed.";
      errorMessage.style.display = "block";
      successMessage.style.display = "none";
      setTimeout(() => (errorMessage.style.display = "none"), 3000);
      return;
    }

    successMessage.textContent = "Registration successful!";
    successMessage.style.display = "block";
    errorMessage.style.display = "none";

    clearRegisterForm();

    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("loggedIn", true);

    setTimeout(() => {
      window.location.href = "user_dashboard.html";
    }, 3000);
  } catch (error) {
    console.error("Error:", error);
    errorMessage.textContent = "Something went wrong.";
    errorMessage.style.display = "block";
    successMessage.style.display = "none";
    setTimeout(() => (errorMessage.style.display = "none"), 3000);
  } finally {
    resetButton();
  }
});

let regButton = document.querySelector("#reg-button")
regButton.addEventListener("click", ()=> {
  hideModal(registerPopup);
  showModal(loginPopup);
})

let login_btn = document.querySelector("#login-btn")
login_btn.addEventListener("click", ()=> {
  hideModal(loginPopup);
  showModal(registerPopup);
})

// Login Elements
let loginForm = document.querySelector("#loginForm");
let loginUsername = document.querySelector("#Username");
let loginPassword = document.querySelector("#Password");
let loginButton = document.querySelector("#loginBtn");

// // Loading and reset feedback
function setLoginLoading() {
  loginButton.disabled = true;
  loginButton.innerHTML = `<div class="spinner" id="spinner"></div>`;
}

function resetLoginButton() {
  loginButton.disabled = false;
  loginButton.innerHTML = "Login";
}

function clearLoginForm() {
  loginUsername.value = "";
  loginPassword.value = "";
}



// // Login user handler
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  setLoginLoading();

  const usernameVal = loginUsername.value.trim();
  const passwordVal = loginPassword.value.trim();

  if (!usernameVal || !passwordVal) {
    loginErrorMessage.textContent = "Please enter both username and password.";
    loginErrorMessage.style.display = "block";
    loginSuccessMessage.style.display = "none";
    resetLoginButton();
    setTimeout(() => (loginErrorMessage.style.display = "none"), 2000);
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:5000/api/blog/userLogin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: usernameVal,
        password: passwordVal,
      }),
    });

    const data = await response.json();
    console.log("Login response data:", data);

    if (!data.success) {
      loginErrorMessage.textContent = data.message || "Login failed.";
      loginErrorMessage.style.display = "block";
      loginSuccessMessage.style.display = "none";
      setTimeout(() => (loginErrorMessage.style.display = "none"), 3000);
      return;
    }

    loginSuccessMessage.textContent = "Login successful!";
    loginSuccessMessage.style.display = "block";
    loginErrorMessage.style.display = "none";

    clearLoginForm();

    localStorage.setItem("user", JSON.stringify(data.data));
    localStorage.setItem("loggedIn", true);

    setTimeout(() => {
      window.location.href = "user_dashboard.html";
    }, 2000);
  } catch (err) {
    console.error("Login error:", err);
    loginErrorMessage.textContent = "Something went wrong. Please try again.";
    loginErrorMessage.style.display = "block";
    loginSuccessMessage.style.display = "none";
  } finally {
    resetLoginButton();
  }
});




// Returns All the Posts to the Homepage
document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const container = document.querySelector("#posts-container");

  if (!container) return;

  fetch("http://127.0.0.1:5000/api/blog/posts")
    .then((res) => res.json())
    .then((data) => {
      if (!data.success) {
        container.innerHTML = `<p>Failed to load posts.</p>`;
        return;
      }

      const posts = data.posts;
      if (posts.length === 0) {
        container.innerHTML = `<p>No posts found.</p>`;
        return;
      }

      let showPosts = "";

      // posts.map((post) => {
      //   const isOwner = currentUser && currentUser.id === post.author_id;
      //   console.log(post.image_url)
      //   showPosts += `
      //     <div class="post" 
      //         data-post-id="${post.id}" 
      //         data-post-email="${post.author_email}" 
      //         data-post-name="${post.author_name}" 
      //         data-post-content="${post.content}" 
      //         data-post-date="${post.date}" 
      //         data-post-title="${post.title}">
              
      //         <h2>${post.title}</h2>
      //         <p><small>By yyy ${post.author_name} on ${post.date}</small></p>
      //         ${
      //           !post.image_url ? `<img src=${post?.image_url} alt="Post Image" />` : ""
      //         }
      //         <p>${post.content.substring(0, 150)}...</p>

            
              
      //         <a href="view_post.html?id=${post.id}">Read More</a>
      //     </div>
      //   `;
      // });

      container.innerHTML = showPosts;

//       // Bind delete buttons
      document.querySelectorAll(".delete-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const postId = btn.getAttribute("data-id");
          if (confirm("Are you sure you want to delete this post?")) {
            fetch(`http://127.0.0.1:5000/api/posts/${postId}`, {
              method: "DELETE",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                user_id: currentUser.id,
              }),
            })
              .then((res) => res.json())
              .then((result) => {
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

      // Bind edit buttons
      document.querySelectorAll(".edit-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const postId = btn.getAttribute("data-id");
          window.location.href = `edit_post.html?id=${postId}`;
        });
      });
    })
    .catch((err) => {
      console.error("Error loading posts:", err);
      container.innerHTML = `<p style="color:red;">Error loading posts.</p>`;
    });
});

// Search Bar Logic
let postPopup = document.querySelector("#postPopupOverlay");
const searchInput = document.querySelector("#searchInput");
const postsContainer = document.querySelector("#posts-container");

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
        allPosts.innerHTML += `
         <div class="dailytales-card">
    <div class="dailytales-header">
      <h2>${post.title}</h2>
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
    if(error){
      console.error(error)
      alert(`Failed to get ${query} from server, check your internet connection`);
        searchInput.value = "";
      searchBtn.innerHTML = `🔍`;
    }
  }
}

let allPosts = [];

async function fetchPosts() {
  postsContainer.innerHTML = `<div class="loader loaderall"></div>`
   getStartedLink.style.display = "none"
  try {
    const res = await fetch("http://localhost:5000/api/blog/posts");

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const contentType = res.headers.get("content-type");
    console.log("Content-Type:", contentType);

    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("Expected JSON but got something else");
    }

    const data = await res.json();
    console.log("Fetched posts:", data);
    console.log(data);
    if (data){
      getStartedLink.style.display = "block"
    }
    allPosts = data.posts;
    displayPosts(allPosts);
  } catch (error) {
     getStartedLink.style.display = "none"
    console.error("Failed to fetch posts:", error);
    postsContainer.innerHTML = "<p>Error loading posts.</p>";
  }
}

// Display posts in DOM
function displayPosts(posts) {
  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    postsContainer.innerHTML = "<p>No posts found.</p>";
    return;
  }

  posts.map((post, index) => {
    const postDiv = document.createElement("div");
    postDiv.classList.add("post");

    postDiv.innerHTML = `
      <h3>${post.title}</h3>
      <p><strong>Author:</strong> ${
        post.author_name
      } | <strong>Date:</strong> ${post.date}</p>
      <p>${post.content.slice(0, 100)}...</p>
      <button class="readMoreBtn" data-index="${index}">Read More</button>
    `;

    postsContainer.appendChild(postDiv);
  });
}


// Read more modal
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("readMoreBtn")) {
    const index = e.target.dataset.index;
    const post = allpopUpPosts[index] || allPosts[index];
    document.querySelector("#modalTitle").textContent = post.title;
    document.querySelector(
      "#modalAuthorDate"
    ).textContent = `By ${post.author_name} on ${post.date}`;
    document.querySelector("#modalImage").src = post.image_url;
    document.querySelector("#modalContent").textContent = post.content;
    document.querySelector("#postModal").style.display = "block";
  }
});

// Close modal
document.querySelector("#closeModal").addEventListener("click", () => {
  document.querySelector("#postModal").style.display = "none";
});

// Load posts on page load
document.addEventListener("DOMContentLoaded", fetchPosts);

// About us Modal
let aboutUsBtn = document.querySelector("#about-us")
aboutUsBtn.addEventListener("click", (e) => {
  e.preventDefault()
  window.location.href = './about_us.html'

});

// home modal

let homelink = document.querySelector("#homeLink" )
homelink.addEventListener("click", (e) => {
  e.preventDefault()
  window.location.href = './home.html'
});