import model from "../model.js"

export const llmNode = async (state, config) => {
    const result = await model.invoke(state.userInput)
    return {messages: [result.content], llmCalls: 1, currentStep: "thinking"}
}