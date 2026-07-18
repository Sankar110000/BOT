import { Telegraf, Markup } from 'telegraf'
import { message } from 'telegraf/filters'
import { config } from "dotenv"

config({ path: "./.env" })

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

bot.action("gmail_connector_action", async(ctx) => {
    await ctx.reply('Connecting gmail...')
    setTimeout(async () => {
        await ctx.reply("Gmail connected successfully")
    }, 1000)
})

bot.launch()