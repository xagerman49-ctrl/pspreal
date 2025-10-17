/*CMD
  command: /setadminwallet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin Wallet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /setadminwallet
  help: Set admin wallet address (only admin)
  need_reply: false
  folder: Admin Wallet
  explanation: Only for admin to set wallet address
CMD*/

let ADMIN_ID = 7858948692 // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Only the admin can execute this command.")
  return
}

let parts = message.split(" ")
if (parts.length < 2) {
  Bot.sendMessage(
    "💼 Please enter the new Admin Wallet address.\n\n📌 Example:\n<code>/setadminwallet 123abc456xyz</code>",
    { parse_mode: "HTML" }
  )
  return
}

let newWallet = parts[1].trim()
if (!newWallet || newWallet.length < 5) {
  Bot.sendMessage("⚠️ Please enter a valid wallet address.")
  return
}

Bot.setProperty("adminWallet", newWallet, "string")
Bot.sendMessage(
  "✅ The new Admin Wallet has been successfully saved:\n<code>" +
    newWallet +
    "</code>",
  { parse_mode: "HTML" }
)
