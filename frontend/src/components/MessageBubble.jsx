
function MessageBubble({ message }) {
    const isUser = message.role === "user";

    return (
        <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>
            <div className={`message-avatar ${isUser ? "user-avatar" : "ai-avatar"}`}>
                {isUser ? "U" : "AI"}
            </div>

            <div className="message-content">
                <p className="message-sender">
                    {isUser ? "You" : "MyGPT"}
                </p>

                <div className="message-text">
                    {message.content}
                </div>
            </div>
        </div>
    );
}

export default MessageBubble;
