
import { useState } from "react";

function ChatInput({ onSend }) {
    const [input, setInput] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const message = input.trim();

        if (!message) return;

        onSend(message);
        setInput("");
    }

    function handleKeyDown(e) {
        if (e.key === "Enter" && !e.shiftKey) {
            handleSubmit(e);
        }
    }

    return (
        <form className="chat-input-container" onSubmit={handleSubmit}>
            <textarea
                placeholder="Message MyGPT..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
            />

            <button type="submit" disabled={!input.trim()}>
                ↑
            </button>
        </form>
    );
}

export default ChatInput;
