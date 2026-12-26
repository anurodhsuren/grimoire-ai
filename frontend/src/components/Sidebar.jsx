
function Sidebar({ conversations, onNewChat, onSelectChat, activeChatId }) {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h2>Grimoire</h2>
                <button onClick={onNewChat}>+ New Chat</button>
            </div>

            <div className="conversation-list">
                <p className="sidebar-label">Recent conversations</p>

                {conversations.map((chat) => (
                    <button
                        key={chat.id}
                        className={`conversation-item ${activeChatId === chat.id ? "active" : ""
                            }`}
                        onClick={() => onSelectChat(chat.id)}
                    >
                        {chat.title}
                    </button>
                ))}
            </div>

            <div className="sidebar-footer">
                <p>Grimoire Personal Assistant</p>
            </div>
        </aside>
    );
}

export default Sidebar;
