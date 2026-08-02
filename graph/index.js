import { END, MessagesValue, ReducedValue, START, StateGraph, StateSchema } from "@langchain/langgraph";
import z from "zod";
import { llmNode } from "./nodes.js";

const agentState = new StateSchema({
    userInput: z.string(),
    messages: MessagesValue,
    currentStep: z.string(),
    llmCalls: new ReducedValue(
        z.number().default(0),
        {reducer: (x, y) => x+y}
    )
})

const agent = new StateGraph(agentState)
.addNode("llmNode", llmNode)
.addEdge(START,  "llmNode")
.addEdge("llmNode", END)
.compile()


export default agent