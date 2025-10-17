/*CMD
  command: /save_admin
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /save_admin
  help: Save admin ID quickly (use: /save_admin 5687564321)
  need_reply: false
  folder: Admin Settings
CMD*/

let parts = message.split(" ");
if (parts.length < 2) {
  Bot.sendMessage("⚙️ Usage: `/save_admin ADMIN_ID`\nExample: `/save_admin 674532996`", { parse_mode: "Markdown" });
  return;
}

let admin_id = parts[1];

if (!admin_id || isNaN(admin_id)) {
  Bot.sendMessage("⚠️ Please enter a valid Admin ID (must be a number).");
  return;
}

Bot.setProperty("admin_id", admin_id, "string");
Bot.sendMessage("✅ Admin ID has been successfully saved!\nNew Admin ID: `" + admin_id + "`", { parse_mode: "Markdown" });
