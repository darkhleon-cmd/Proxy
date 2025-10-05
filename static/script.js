document.addEventListener("DOMContentLoaded", () => {
    const messageInput = document.getElementById("message-input");
    const sendButton = document.getElementById("send-button");
    const chatHistory = document.getElementById("chat-history");

    const sendMessage = async () => {
        const message = messageInput.value.trim();
        if (message === "") return;

        appendMessage("user", message);
        messageInput.value = "";

        try {
            const response = await fetch("/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ message: message }),
            });

            const data = await response.json();
            appendMessage("bot", data.response);
        } catch (error) {
            console.error("Error:", error);
            appendMessage("bot", "Sorry, something went wrong.");
        }
    };

    const appendMessage = (sender, text) => {
        const messageContainer = document.createElement("div");
        messageContainer.classList.add(sender === "user" ? "user-message" : "bot-message");

        const messageBubble = document.createElement("div");
        messageBubble.classList.add("message-bubble");
        messageBubble.textContent = text;

        messageContainer.appendChild(messageBubble);
        chatHistory.appendChild(messageContainer);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    };

    sendButton.addEventListener("click", sendMessage);
    messageInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });
});