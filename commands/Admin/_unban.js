/*CMD
  command: /unban
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Admin
  answer: *Send The User's Telegram ID to Unban*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /unban
  help: Unban a user by Telegram ID (admin only)
  need_reply: true
  folder: Admin
  answer: Please enter the user ID to unban:
CMD*/

var admin_id = Bot.getProperty("admin_id"); // 🔒 Admin Telegram ID

if (user.telegramid != ADMIN_ID) {
  Bot.sendMessage("⛔ Only admin can use this command.");
  return;
}

var idForUnBan = message;

if (!idForUnBan || isNaN(idForUnBan)) {
  Bot.sendMessage("⚠️ Please enter a valid numeric user ID.");
  return;
}

if (user.telegramid == idForUnBan) {
  Bot.sendMessage("⚠️ You cannot unban yourself!");
  return;
}

Bot.unblockChat(idForUnBan);
Bot.sendMessage("✅ Successfully unbanned user: `" + idForUnBan + "`", { parse_mode: "Markdown" });
