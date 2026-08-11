// API endpoint
const url = "https://jsonplaceholder.typicode.com/users";

// Select HTML elements
const loadButton = document.querySelector("#loadButton");
const message = document.querySelector("#message");
const userList = document.querySelector("#users");

// Async function for loading users
const loadUsers = async () => {
  // Show loading feedback
  message.textContent = "Loading users...";
  userList.innerHTML = "";

  // Prevent repeated clicks while loading
  loadButton.disabled = true;

  try {
    // First await: request data from the API
    const response = await fetch(url);

    // Check whether the HTTP response was successful
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    // Second await: convert JSON into JavaScript data
    const users = await response.json();

    // Display the users using map and template literals
    userList.innerHTML = users
      .map(({ name, email, phone, website, address }) => {
        return `
          <li class="user-card">
            <h2>${name}</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Website:</strong> ${website}</p>
            <p><strong>City:</strong> ${address.city}</p>
          </li>
        `;
      })
      .join("");

    message.textContent = `${users.length} users loaded successfully.`;
  } catch (error) {
    console.error("Failed to load users:", error);

    // Show a friendly error message
    message.textContent =
      "Sorry, the user information could not be loaded. Please try again.";
  } finally {
    // Runs after success or failure
    loadButton.disabled = false;
  }
};

// Start the request when the button is clicked
loadButton.addEventListener("click", loadUsers);