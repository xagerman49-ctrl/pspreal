/*CMD
  command: /history
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Withdraw

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /history
  help: Shows the last 10 withdrawal history records
  need_reply: false
  auto_retry_time: 
  folder: Withdraw
  answer: 
  keyboard: 
  aliases: 📜 history
CMD*/

var history = User.getProperty("withdraw_history");

if (!history || history.length === 0) {
  Bot.sendMessage("ℹ️ You haven’t made any withdrawals yet.");
  return;
}

var text = "📜 *Your recent withdrawal history:*\n\n";

for (var i = 0; i < history.length; i++) {
  var h = history[i];
  text +=
    "🆔 #" + h.id +
    "\n💰 Amount: " + h.amount + " " + (bot.currency || "USDT") +
    "\n💸 Commission: " + h.commission + " " + (bot.currency || "USDT") +
    "\n💼 Wallet: `" + h.wallet + "`" +
    "\n📅 Date: " + h.date +
    "\n📊 Status: " + h.status +
    "\n\n";
}

Bot.sendMessage(text, { parse_mode: "Markdown" });
