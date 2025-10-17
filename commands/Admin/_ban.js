/*CMD
  command: /ban
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin
  answer: *Send the user's Telegram ID to ban?*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /ban
  help: Ban a user by Telegram ID (admin only)
  need_reply: true
  folder: Admin
  answer: Please enter the user ID to ban:
CMD*/

var admin_id = Bot.getProperty("admin_id"); // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Only admin can use this command.");
  return;
}

var idForBan = message;

if (!idForBan || isNaN(idForBan)) {
  Bot.sendMessage("⚠️ Please enter a valid numeric user ID.");
  return;
}

if (user.telegramid == idForBan) {
  Bot.sendMessage("⚠️ You cannot ban yourself!");
  return;
}

Bot.blockChat(idForBan);
Bot.sendMessage("✅ Successfully banned user: `" + idForBan + "`", { parse_mode: "Markdown" });
