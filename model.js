import { initChatModel } from "langchain"

const model = await initChatModel("llama-3.3-70b-versatile", { modelProvider: "groq" })

export default model