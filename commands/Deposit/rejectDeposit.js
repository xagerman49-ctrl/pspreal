/*CMD
  command: rejectDeposit
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Deposit

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// rejectDeposit
try {
  var requestId = params;
  if (!requestId) { Bot.sendMessage("⚠️ Request ID not found."); return; }

  var pending = Bot.getProperty("pending_deposit_" + requestId, "json");
  if (!pending) { Bot.sendMessage("⚠️ This request was not found or has already been processed."); return; }

  Bot.sendMessageToChatWithId(pending.user_id, "❌ Your payment was rejected by the admin. If you made the payment by mistake, please contact the admin.");

  var logs = Bot.getProperty("deposit_logs", "json");
  if (!Array.isArray(logs)) logs = [];
  logs.push({ id: requestId, user_id: pending.user_id, amount: pending.amount, wallet: pending.wallet, status: "rejected", date: new Date().toLocaleString() });
  Bot.setProperty("deposit_logs", logs, "json");

  Bot.setProperty("pending_deposit_" + requestId, null, "json");
  Bot.sendMessage("❌ Deposit #" + requestId + " was rejected.");

} catch (e) {
  var ADM = [7858948692];
  for (var m=0;m<ADM.length;m++) Bot.sendMessageToChatWithId(ADM[m], "Error in rejectDeposit:\n"+(e.stack||e));
  Bot.sendMessage("Oh. Error happened 😢. Bug report was sent");
}
