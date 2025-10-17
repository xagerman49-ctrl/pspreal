/*CMD
  command: onUserİnput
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

let awaiting = Bot.getProperty("awaiting_admin_wallet");

if (awaiting) {
  let wallet = message;

  if (!wallet || wallet.length < 5) {
    Bot.sendMessage("❌ Please send a valid wallet address.");
    return;
  }

  Bot.setProperty("admin_wallet", wallet, "string");
  Bot.setProperty("awaiting_admin_wallet", false, "bool");

  Bot.sendMessage("✅ Admin wallet successfully saved:\n" + wallet);
}
