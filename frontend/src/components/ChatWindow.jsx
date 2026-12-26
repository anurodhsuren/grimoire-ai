
import MessageBubble from "./MessageBubble";

function ChatWindow({ messages, activeChat }) {
    return (
        <main className="chat-window">
            <header className="chat-header">
                <h3>{activeChat ? activeChat.title : "New Chat"}</h3>
                <span>MyGPT Assistant</span>
            </header>

            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="welcome-screen">
                        <h1>How can I help you today?</h1>
                        <p>Start a conversation with MyGPT.</p>
                    </div>
                ) : (
                    messages.map((message) => (
                        <MessageBubble
                            key={message.id}
                            message={message}
                        />
                    ))
                )}
            </div>
        </main>
    );
}

export default ChatWindow;
