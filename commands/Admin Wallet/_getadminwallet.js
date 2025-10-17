/*CMD
  command: /getadminwallet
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
  command: /getadminwallet
  help: Show current admin wallet (only admin)
  need_reply: false
  folder: Admin Wallet
  explanation: Only admin can view it
CMD*/

let ADMIN_ID = 7858948692; // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Only admin can execute this command.");
  return;
}

let wallet = Bot.getProperty("adminWallet");
if (!wallet) {
  Bot.sendMessage("⚠️ No Admin Wallet has been set yet.");
  return;
}

Bot.sendMessage("💼 Current Admin Wallet:\n<code>" + wallet + "</code>", {
  parse_mode: "HTML",
});
