import { useState } from "react";
import axios from "axios";

import MainLayout from "../layouts/MainLayout";

function AIChat() {

  const [messages, setMessages] = useState([
    {
      text: "Hello 👋 I am your AI Healthcare Assistant. How can I help you today?",
      sender: "bot"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (input.trim() === "") return;

    const userMessage = {
      text: input,
      sender: "user"
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input;

    setInput("");
    setLoading(true);

    try {

      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content:
                "You are a professional AI healthcare assistant."
            },
            {
              role: "user",
              content: currentInput
            }
          ]
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
          }
        }
      );

      const botReply = {
        text: response.data.choices[0].message.content,
        sender: "bot"
      };

      setMessages((prev) => [...prev, botReply]);

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          text: "Unable to fetch AI response currently.",
          sender: "bot"
        }
      ]);

    }

    setLoading(false);
  };

  return (

    <MainLayout>

      <h1 className="text-4xl font-bold mb-8 dark:text-white">
        AI Health Assistant
      </h1>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-md h-[75vh] flex flex-col transition duration-300">

        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`max-w-[75%] p-4 rounded-2xl text-sm md:text-base ${
                msg.sender === "user"
                  ? "bg-blue-500 text-white ml-auto"
                  : "bg-slate-100 dark:bg-slate-700 dark:text-white"
              }`}
            >
              {msg.text}
            </div>

          ))}

          {loading && (

            <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-2xl w-fit">

              <div className="flex gap-2">

                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>

                <div
                  className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>

                <div
                  className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                ></div>

              </div>

            </div>

          )}

        </div>

        <div className="border-t dark:border-slate-700 p-4 flex gap-4">

          <input
            type="text"
            placeholder="Ask AI healthcare assistant..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            className="flex-1 border dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded-xl px-4 py-3 outline-none"
          />

          <button
            onClick={sendMessage}
            className="bg-blue-500 hover:bg-blue-600 transition text-white px-6 py-3 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>

    </MainLayout>

  );
}

export default AIChat;