import express from "express";
import bodyParser from "body-parser";
import { Ollama } from "@langchain/ollama";
import cors from 'cors'

const app = express();
const PORT = 8080;

app.use(bodyParser.json());
app.use(cors())

const model = new Ollama({
  model: "mistral",
  baseUrl: "http://localhost:11434",
});



app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: "Prompt is required" });

   
    const response = await model.invoke(
      `You are a helpful assistant and format the answer using bullet points.\n\n User: ${prompt}`
    );

    res.json({ response });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});



// import express from "express";
// import bodyParser from "body-parser";
// import cors from "cors";
// import chatRoutes from "./routes/chat.js";

// const app = express();
// const PORT = 8080;

// app.use(bodyParser.json());
// app.use(cors());
// app.use("/api", chatRoutes);

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


// import express from "express";
// import bodyParser from "body-parser";
// import cors from "cors";
// import axios from "axios";
// import * as cheerio from "cheerio";
// import { Ollama } from "@langchain/ollama";
// import { ConversationChain } from "langchain/chains";
// import { BufferMemory } from "langchain/memory";

// const app = express();
// const PORT = 8080;

// app.use(bodyParser.json());
// app.use(cors());

// // Initialize the model
// const model = new Ollama({
//   model: "mistral",
//   baseUrl: "http://localhost:11434",
// });

// // Memory to track conversation history
// const memory = new BufferMemory();

// // Create a conversation chain with memory
// const chain = new ConversationChain({
//   llm: model,
//   memory: memory,
// });

// // Basic web crawling function using cheerio
// async function crawlWebsite(url) {
//   try {
//     const { data } = await axios.get(url);
//     const $ = cheerio.load(data);
//     const text = $("body").text().replace(/\s+/g, " ").trim();
//     return text.slice(0, 2000); // Limit length to avoid overload
//   } catch (error) {
//     console.error("Web crawl error:", error.message);
//     return "";
//   }
// }

// // POST endpoint for generating responses
// app.post("/generate", async (req, res) => {
//   try {
//     const { prompt, url } = req.body;

//     if (!prompt) {
//       return res.status(400).json({ error: "Prompt is required" });
//     }

//     let context = "";
//     if (url) {
//       context = await crawlWebsite(url);
//     }

//     const finalPrompt = `
//       You are a helpful assistant

//       ${context ? "Here is some reference content:\n" + context : ""}
      
//       User: ${prompt}
//     `;

//     const response = await chain.call({ input: finalPrompt });

//     res.json({ response: response.response });
//   } catch (error) {
//     console.error("Error in /generate:", error.message);
//     res.status(500).json({ error: error.message });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`✅ Server is running on http://localhost:${PORT}`);
// });

