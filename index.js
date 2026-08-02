import { config } from "dotenv"
config({ path: "./.env" })

import { Telegraf, Markup, session } from 'telegraf'
import { message } from 'telegraf/filters'
import { getResponse } from './commands/ai_response.js'
import { AIMessage, HumanMessage } from "langchain"
import agent from "./graph/index.js"

const bot = new Telegraf(process.env.BOT_TOKEN)

bot.use(session())

bot.use((ctx, next) => {
    ctx.session ??= {isChatting: false, messages: []};
    return next()
})

bot.command("start", async(ctx) => {
    const username = ctx.update.message.from.first_name
    await ctx.reply(`Hello ${username}`)
    await ctx.reply(`I am your AI assiatnt to make your daily works more easier`, 
        Markup.inlineKeyboard([
            [Markup.button.callback("Chat with AI", "chat-action")],
            [Markup.button.callback("Connect Apps", "connect-action")],
        ])
    )
})

bot.command("endchat", async (ctx) => {
    ctx.session.isChatting = false
    await ctx.reply(`You chat has been ended`, 
        Markup.inlineKeyboard([
            [Markup.button.callback("Chat with AI", "chat-action")],
            [Markup.button.callback("Connect Apps", "connect-action")],
        ])
    )
})

bot.action("connect-action", async (ctx) => {
   
    await ctx.reply(`Below are the available connectors 👇`, 
        Markup.inlineKeyboard([
            [Markup.button.callback("Gmail", "gmail_connector_action")],
        ])
    )
})


bot.action("chat-action", async(ctx) => {
    ctx.session.isChatting = true
    console.log(ctx.session.isChatting);
    
    ctx.reply("Ur connected to the Ai assistant 🤖")
    ctx.reply("You can end the chat by sending '/endchat'")
})

bot.on(message('text'), async (ctx) => {
    if (!ctx.session.isChatting) {
        ctx.reply("Invlaid input")
        return
    }
    ctx.session.messages.push(new HumanMessage(ctx.update.message.text))
    const result = await agent.invoke({messages: [new HumanMessage("Hello")]})
    ctx.session.messages.push(new AIMessage(result))

    console.log(ctx.session.messages)
    ctx.reply(result)
})

bot.action("gmail_connector_action", async(ctx) => {
    await ctx.reply('Connecting gmail...')
    setTimeout(async () => {
        await ctx.reply("Gmail connected successfully")
    }, 1000)
})



bot.launch()