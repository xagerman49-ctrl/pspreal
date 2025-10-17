/*CMD
  command: setadminwallet_step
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

Bot.sendMessage("💼 Please send the new Admin Wallet address (address only, no commands).");
Bot.setProperty("awaiting_admin_wallet", true, "bool");
