import React, { useState, useRef } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

const App = () => {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  // const chatRef = useRef(null);

  const sendPrompt = async () => {
    if (!prompt.trim()) return;

    const userMessage = { sender: "user", text: prompt };
    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");

    try {
      const res = await axios.post("http://localhost:8080/generate", {
        prompt,
      });
      const botMessage = { sender: "bot", text: res.data.response };
      setMessages((prev) => [...prev, botMessage]);

      // setTimeout(() => {
      //   chatRef.current.scrollTop = chatRef.current.scrollHeight;
      // }, 100);
    } catch (error) {
      const errorMsg = {
        sender: "bot",
        text: `Error: ${error.response?.data?.error || error.message}`,
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  
  const formatResponse = (text) => {
    return <ReactMarkdown>{text}</ReactMarkdown>;
  };

  return (
    <div className="flex items-center justify-center h-full bg-black">
      <div className="w-full  bg-black p-6 rounded shadow-md">
        <div
          // ref={chatRef}
          className="h-full overflow-y-auto  mb-4 p-2  rounded"
        >
           { messages?.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <span
                  className={`px-3 py-2 mb-4 rounded-lg max-w-full ${
                    msg.sender === "user"
                      ? "bg-blue-100 text-right"
                      : "bg-gray-200"
                  }`}
                >
                  {formatResponse(msg.text)}
                  {/* {msg.text} */}
                </span>
              </div>
            ))}
          
        </div>
        <div className="flex fixed bottom-0 w-[90%] justify-center bg-black">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendPrompt()}
            placeholder="Type your message..."
            className="flex-1 border px-3 py-2 rounded-l bg-black text-white mx-auto"
          />
          <button
            onClick={sendPrompt}
            className="bg-red-600 text-white px-4 rounded-r"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;

// // test


// import React, { useState } from 'react';
// import axios from 'axios';
// import './App.css';

// function App() {
//   const [prompt, setPrompt] = useState('');
//   const [url, setUrl] = useState('');
//   const [response, setResponse] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleGenerate = async () => {
//     if (!prompt) {
//       alert('Prompt is required');
//       return;
//     }

//     setLoading(true);
//     setResponse('');

//     try {
//       const res = await axios.post('http://localhost:8080/generate', {
//         prompt,
//         url
//       });

//       setResponse(res.data.response);
//     } catch (err) {
//       console.error(err);
//       setResponse('Error generating response. Please check the backend.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="App">
//       <h1>🚗 Car Assistant</h1>

//       <div className="input-container">
//         <textarea
//           placeholder="Ask something about cars..."
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           rows={4}
//         />
//         <input
//           type="text"
//           placeholder="Optional: Web page URL"
//           value={url}
//           onChange={(e) => setUrl(e.target.value)}
//         />
//         <button onClick={handleGenerate} disabled={loading}>
//           {loading ? 'Generating...' : 'Generate'}
//         </button>
//       </div>

//       {response && (
//         <div className="response">
//           <h3>AI Response:</h3>
//           <pre>{response}</pre>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;


