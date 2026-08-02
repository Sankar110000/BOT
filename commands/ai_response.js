import { initChatModel } from "langchain";
import { SystemMessage, HumanMessage } from "langchain";
import model from "../model.js"


export async function getResponse(query="") {
    const SYSTEM_PROMT = new SystemMessage(`You are a simple chat-bot who resolve the queries of the user`)
    const messages = [SYSTEM_PROMT, new HumanMessage(query)]

    const result = await model.invoke(messages)
    
    return result.content
}