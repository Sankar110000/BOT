import { config } from "dotenv"
config({ path: "./.env" })

import { Telegraf, Markup } from 'telegraf'
import { message } from 'telegraf/filters'
import { getResponse } from './commands/ai_response.js'



const bot = new Telegraf(process.env.BOT_TOKEN)

bot.command("start", async (ctx) => {
    const username = ctx.update.message.from.first_name
    await ctx.reply(`Hello ${username}`)
    await ctx.reply(`Below are the available connectors 👇`, 
        Markup.inlineKeyboard([
            [Markup.button.callback("Gmail", "gmail_connector_action")],
        ])
    )
})

bot.on(message("text"), async(ctx) => {
    const result = await getResponse(ctx.update.message.text)
    ctx.reply(result)
})

bot.action("gmail_connector_action", async(ctx) => {
    await ctx.reply('Connecting gmail...')
    setTimeout(async () => {
        await ctx.reply("Gmail connected successfully")
    }, 1000)
})



bot.launch()