const API_BASE = "http://localhost:8080";

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!email.endsWith('@klh.edu.in')) {
    alert('Please sign in with your campus email (rollno@klh.edu.in)');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const rawText = await response.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch (parseErr) {
      data = null;
    }

    if (response.ok && data && data.token) {
      localStorage.setItem('jwtToken', data.token);
      localStorage.setItem('user', data.email || email);
      localStorage.setItem('userEmail', data.email || email);
      localStorage.setItem('userName', data.name || '');
      localStorage.setItem('userRole', data.role || 'ROLE_USER');
      window.location.href = 'main.html';
    } else if (response.ok) {
      alert('Authentication succeeded, but no session token was returned.');
    } else {
      const errMsg = (data && (data.message || data.error)) || rawText;
      alert(errMsg || 'Login failed. Please check your credentials.');
    }
  } catch (error) {
    console.error(error);
    alert('Cannot connect to authentication service. Please ensure API Gateway and User Service are running.');
  }
});
