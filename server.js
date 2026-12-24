
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;
const APP_URL = "https://calculusvv-1.onrender.com/";

app.use(express.static(
  path.join(__dirname, "public", "public")
));

app.get("/api/status", (req, res) => {
  res.json({
    app: "CalculusV",
    status: "Online",
    version: "1.0.0"
  });
});

app.post("/telegram-webhook", async (req, res) => {
  if (!WEBHOOK_SECRET ||
      req.get("x-telegram-bot-api-secret-token") !== WEBHOOK_SECRET) {
    return res.sendStatus(403);
  }

  res.sendStatus(200);

  const message = req.body.message;

  if (!message || !message.text || !message.chat) return;

  if (message.text.startsWith("/start")) {
    try {
      await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: message.chat.id,
            text: "Welcome to CalculusV! 🚀",
            reply_markup: {
              inline_keyboard: [[
                {
                  text: "🚀 Open CalculusV",
                  web_app: { url: APP_URL }
                }
              ]]
            }
          })
        }
      );
    } catch (error) {
      console.error("Telegram message failed:", error.message);
    }
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("CalculusV is running!");
});
