/*CMD
  command: withdraw_logs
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

/* 🔹 Withdraw Logs — for admins only */

try {
  // admin IDs
var admin_id = Bot.getProperty("admin_id"); // <-- add admin Telegram IDs here

  if (ADMIN_IDS.indexOf(user.telegramid) === -1) {
    Bot.sendMessage("🚫 You are not authorized to perform this action.");
    return;
  }

  var logs = Bot.getProperty("withdraw_logs");
  if (!logs || !Array.isArray(logs) || logs.length === 0) {
    Bot.sendMessage("📭 There are no withdrawal transactions yet.");
    return;
  }

  // show recent transactions (e.g., last 20)
  var recent = logs.slice(-20).reverse();

  var text = "📜 *Withdrawal Transactions (Last " + recent.length + ")*\n\n";
  for (var i = 0; i < recent.length; i++) {
    var l = recent[i];
    text +=
      "🆔 ID: " + l.id + "\n" +
      "👤 User ID: `" + l.user_id + "`\n" +
      "💰 Amount: " + l.amount + " USDT\n" +
      "🔗 Wallet: `" + l.wallet + "`\n" +
      "📅 Date: " + l.date + "\n" +
      (l.status === "approved" ? "✅ *Approved*" : "❌ *Rejected*") +
      "\n---------------------------\n";
  }

  Bot.sendMessage(text, { parse_mode: "Markdown" });
} catch (e) {
  var ADM = [7858948692];
  for (var j in ADM) {
    Bot.sendMessageToChatWithId(ADM[j], "❗ withdraw_logs error:\n" + e);
  }
  Bot.sendMessage("An error occurred 😢");
}
