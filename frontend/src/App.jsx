
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

import "./App.css";

function App() {
  const [conversations, setConversations] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  const activeChat = conversations.find(
    (chat) => chat.id === activeChatId
  );

  const messages = activeChat ? activeChat.messages : [];

  function handleNewChat() {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
    };

    setConversations((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  }

  function handleSendMessage(content) {
    let chatId = activeChatId;

    if (!chatId) {
      chatId = Date.now();

      const newChat = {
        id: chatId,
        title: content.slice(0, 30),
        messages: [],
      };

      setConversations((prev) => [newChat, ...prev]);
      setActiveChatId(chatId);
    }

    const newMessage = {
      id: Date.now(),
      role: "user",
      content,
    };

    setConversations((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
            ...chat,
            title:
              chat.messages.length === 0
                ? content.slice(0, 30)
                : chat.title,
            messages: [...chat.messages, newMessage],
          }
          : chat
      )
    );
  }

  return (
    <div className="app-layout">
      <Sidebar
        conversations={conversations}
        activeChatId={activeChatId}
        onNewChat={handleNewChat}
        onSelectChat={setActiveChatId}
      />

      <div className="chat-main">
        <ChatWindow
          messages={messages}
          activeChat={activeChat}
        />

        <ChatInput onSend={handleSendMessage} />
      </div>
    </div>
  );
}

export default App;
