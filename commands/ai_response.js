import { initChatModel } from "langchain";
import { SystemMessage, HumanMessage } from "langchain";


const model = await initChatModel("llama-3.3-70b-versatile", { modelProvider: "groq" },)

export async function getResponse(query="") {
    const SYSTEM_PROMT = new SystemMessage(`You are a simple chat-bot who relove the queries of the user`)
    const messages = [SYSTEM_PROMT, new HumanMessage(query)]

    const result = await model.invoke(messages)
    
    return result.content
}