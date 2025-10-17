/*CMD
  command: rejectWithdraw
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

// rejectWithdraw
try {
  var request_id = params;
  if (!request_id) {
    Bot.sendMessage("⚠️ Request ID not found.");
    return;
  }

  var data = Bot.getProperty("withdraw_" + request_id);
  if (!data) {
    Bot.sendMessage("⚠️ This request has already been processed or does not exist.");
    return;
  }

  // notify user
  Bot.sendMessageToChatWithId(
    data.user_id,
    "❌ *Your withdrawal request has been rejected by the admin.*\n\n" +
    "💰 Amount: " + data.amount + " " + (bot.currency || "USDT")
  );

  Bot.sendMessage("❌ Withdraw #" + request_id + " has been rejected.");

  // log
  var logs = Bot.getProperty("withdraw_logs");
  if (!Array.isArray(logs)) logs = [];
  logs.push({
    id: data.id,
    user: data.user_id,
    amount: data.amount,
    wallet: data.wallet,
    status: "rejected",
    date: new Date().toLocaleString()
  });
  Bot.setProperty("withdraw_logs", logs, "json");

  // delete request
  Bot.setProperty("withdraw_" + request_id, null, "json");

} catch (e) {
  var admin_id = Bot.getProperty("admin_id");
  for (var m = 0; m < ADM.length; m++) {
    Bot.sendMessageToChatWithId(
      ADM[m],
      "Error in rejectWithdraw (id " + params + "):\n" +
      (e && e.stack ? e.stack : String(e))
    );
  }
  Bot.sendMessage("Oh. Error happened 😢. Bug report was sent");
}

var history = User.getProperty("withdraw_history") || [];
for (var i = 0; i < history.length; i++) {
  if (history[i].id == request_id) {
    history[i].status = "❌ Rejected";
    break;
  }
}
User.setProperty("withdraw_history", history, "json");
