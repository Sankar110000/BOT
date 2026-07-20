# Telegram AI Bot

A simple Telegram bot built with Telegraf and LangChain. It connects to a Groq-hosted `llama-3.3-70b-versatile` chat model and supports basic session-based chat flow plus a mock Gmail connector.

## Features

- `/start` command to begin interaction
- Inline keyboard to:
  - Chat with the AI assistant
  - Connect apps (currently Gmail connector mock)
- Session-based chat mode with `/endchat` to stop conversation
- AI response generation using LangChain and Groq model provider

## Prerequisites

- Node.js 18 or newer
- A Telegram bot token
- A Groq-compatible environment for the `llama-3.3-70b-versatile` model

## Installation

1. Clone or open the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root with the following content:

```env
BOT_TOKEN=your_telegram_bot_token
```

4. Start the bot:

```bash
node index.js
```

## Usage

- Send `/start` to the bot in Telegram.
- Tap **Chat with AI** to enter chat mode.
- Send any text message while chat mode is active to get an AI response.
- Use `/endchat` to exit chat mode.
- Tap **Connect Apps** and select **Gmail** to simulate a Gmail connection.

## Code Overview

- `index.js`: bot initialization and Telegram command/action handling.
- `commands/ai_response.js`: initializes LangChain chat model and returns AI-generated text.

## Notes

- The Gmail connector is currently a simulated flow; it sends a confirmation message after a short delay.
- The model is invoked through Groq and requires that Groq credentials or a working environment are configured separately if not embedded in `.env`.

## License

This project is provided as-is under the ISC license.
