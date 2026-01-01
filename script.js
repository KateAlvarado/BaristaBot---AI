const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// OpenAI API key here
const OPENAI_API_KEY = "process.env.OPENAI_API_KEY";

sendBtn.addEventListener("click", async () => {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";
  addMessage("BaristaBot is thinking... ☕", "bot");

  try {
    const reply = await getAIReply(message);
    removeLastBotMessage(); // removes“thinking” message
    addMessage(reply, "bot");
  } catch (error) {
    removeLastBotMessage();
    addMessage("Oops! Something went wrong. Please try again later.", "bot");
    console.error(error);
  }
});

function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add(`${sender}-message`);
  messageDiv.textContent = text;
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function removeLastBotMessage() {
  const messages = document.querySelectorAll(".bot-message");
  if (messages.length > 0) {
    messages[messages.length - 1].remove();
  }
}

//  Fetch reply from OpenAI
async function getAIReply(userText) {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini", // lightweight chat model
      messages: [
        {
          role: "system",
          content:
            "You are BaristaBot, a friendly AI barista who loves talking about coffee, matcha, and cozy drinks. Respond warmly and conversationally.",
        },
        { role: "user", content: userText },
      ],
      temperature: 0.8,
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content.trim();
}

