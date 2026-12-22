const signupForm = document.getElementById("signupForm");
const API_BASE = "http://localhost:8080";
signupForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const rollNo = document.getElementById("rollno").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // KLH email validation
  if (!email.endsWith("@klh.edu.in")) {
    alert("Please use your KLH campus email.");
    return;
  }

  // Password validation
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  const userData = {
    name: name,
    rollNo: rollNo,
    email: email,
    password: password
  };

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
});

    const message = await response.text();

    if (response.ok) {
      alert("Registration Successful!");

      localStorage.setItem("userEmail", email);

      window.location.href = "index.html";
    } else {
      alert(message);
    }

  } catch (error) {
    console.error(error);
    alert("Cannot connect to server. Please start API Gateway and User Service.");
  }
});