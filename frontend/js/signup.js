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
    alert("Please use your KLH campus email (rollno@klh.edu.in).");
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
      alert("Registration Successful! Please login.");
      localStorage.setItem("userEmail", email);
      localStorage.setItem("user", email);
      window.location.href = "index.html";
    } else {
      let cleanMsg = message;
      try {
        const errObj = JSON.parse(message);
        if (errObj.message) {
          cleanMsg = errObj.message;
        } else if (errObj.status === 503 || errObj.status === 500) {
          cleanMsg = "Authentication service is currently syncing with registry. Please retry in a few seconds.";
        } else if (errObj.status === 400) {
          cleanMsg = "Email already registered or invalid inputs.";
        }
      } catch (err) {
        // Plain text message from backend, e.g. "Email already exists"
      }
      alert(cleanMsg || "Registration failed. Please check your details.");
    }
  } catch (error) {
    console.error(error);
    alert("Cannot connect to server. Please ensure API Gateway and User Service are running.");
  }
});