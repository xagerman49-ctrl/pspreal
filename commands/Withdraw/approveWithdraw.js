/*CMD
  command: approveWithdraw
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

try {
  var text = params || command || message;

  if (!text) {
    Bot.sendMessage("⚠️ Command information not found.");
    return;
  }

  // supports both "approveWithdraw 12345" format and inline objects
  var parts = (text + "").trim().split(" ");
  var request_id = parts.length > 1 ? parts[1] : parts[0].replace("approveWithdraw", "").trim();

  if (!request_id) {
    Bot.sendMessage("⚠️ Request ID not found.");
    return;
  }

  var data = Bot.getProperty("withdraw_" + request_id);
  if (!data) {
    Bot.sendMessage("❌ This withdrawal request was not found.");
    return;
  }

  var userRes = Libs.ResourcesLib.anotherUserRes("balance", data.user_id);
  var userBalance = userRes.value();

  if (userBalance < data.amount) {
    Bot.sendMessage("⚠️ The user's balance is insufficient.");
    return;
  }

  // deduct from balance
  userRes.add(-data.amount);

  // notify user
  Bot.sendMessageToChatWithId(
    data.user_id,
    "✅ Withdrawal approved!\n\n" +
    "💰 Amount: " + data.amount + " " + (bot.currency || "USDT") + "\n" +
    "🔗 Wallet: `" + data.wallet + "`\n\n" +
    "💸 The funds will be sent shortly."
  );

  // notify admin
  Bot.sendMessage("✅ Withdrawal #" + request_id + " successfully approved.");

  // delete request data
  Bot.setProperty("withdraw_" + request_id, null, "json");

} catch (e) {
  var admin_id = Bot.getProperty("admin_id");
  for (var i = 0; i < ADMINS.length; i++) {
    Bot.sendMessageToChatWithId(
      ADMINS[i],
      "Error in approveWithdraw:\n" + (e && e.stack ? e.stack : String(e))
    );
  }
  Bot.sendMessage("Oh. Error happened 😢. Bug report was sent");
}
// 🔹 Update status in user's history
var history = User.getProperty("withdraw_history") || [];
for (var i = 0; i < history.length; i++) {
  if (history[i].id == request_id) {
    history[i].status = "✅ Approved";
    break;
  }
}
User.setProperty("withdraw_history", history, "json");
