/*CMD
  command: /save_wallet
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Set Wallet

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// Command: /save_wallet
if (request.command === "/save_wallet") {
  var addr = request.message && request.message.trim();
  if (!addr || addr.length < 5) {
    Bot.sendMessage("⚠️ The wallet address looks invalid. Please try again with a correct address.");
    return;
  }

  // Save to user property
  User.setProperty("walletAddress", addr, "string");
  Bot.sendMessage("✅ Your wallet address has been saved: \n" + addr);
}
