document.addEventListener("DOMContentLoaded", () => {
    // Get elements
    const sendButton = document.getElementById("send-button");
    const userInput = document.getElementById("user-input");
    const messageContainer = document.getElementById("class-messager");

    // Bot responses
    const botResponses = {
        hello: "Hello! How can I help you today?",
        hi: "Hi there! How can I assist you today?",
        bye: "Goodbye! Have a great day!",
        default: "I'm not sure I understand. Could you try asking something else?"
    };

    // Function to add a message
    function addMessage(text, type) {
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("message", type + "-message");

        const messageText = document.createElement("p");
        messageText.textContent = text;

        messageDiv.appendChild(messageText);
        messageContainer.appendChild(messageDiv);

        // Scroll to bottom
        messageContainer.scrollTop = messageContainer.scrollHeight;
    }

    // Function to get bot reply
    function getBotReply(userText) {
        const lowerText = userText.toLowerCase();
        return botResponses[lowerText] || botResponses.default;
    }

    // Handle send button click
    sendButton.addEventListener("click", () => {
        const text = userInput.value.trim();
        if (text !== "") {
            addMessage(text, "user"); // Add user message
            userInput.value = "";

            // Bot reply
            setTimeout(() => {
                const reply = getBotReply(text);
                addMessage(reply, "bot");
            }, 500);
        }
    });

    // Allow pressing Enter to send
    userInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            sendButton.click();
        }
    });
});