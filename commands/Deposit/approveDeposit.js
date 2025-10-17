/*CMD
  command: approveDeposit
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

// approveDeposit
try {
  var requestId = params;
  if (!requestId) { Bot.sendMessage("⚠️ Request ID not found."); return; }

  var pending = Bot.getProperty("pending_deposit_" + requestId, "json");
  if (!pending) { Bot.sendMessage("⚠️ This request was not found or has already been processed."); return; }

  var balanceKey = "balance_" + pending.user_id;
  var cur = parseFloat(Bot.getProperty(balanceKey)) || 0;
  var newBal = cur + parseFloat(pending.amount);
  Bot.setProperty(balanceKey, newBal, "float");

  // notify the user
  Bot.sendMessageToChatWithId(pending.user_id,
    "✅ Your payment has been approved!\n" +
    "💰 Credited amount: " + pending.amount + " " + (bot.currency || "USDT") + "\n" +
    "📊 New balance: " + newBal + " " + (bot.currency || "USDT")
  );

  // confirmation for admin (the one who executed the command)
  Bot.sendMessage("✅ Deposit #" + requestId + " approved. New balance: " + newBal);

  // log
  var logs = Bot.getProperty("deposit_logs", "json");
  if (!Array.isArray(logs)) logs = [];
  logs.push({ id: requestId, user_id: pending.user_id, amount: pending.amount, wallet: pending.wallet, status: "approved", date: new Date().toLocaleString() });
  Bot.setProperty("deposit_logs", logs, "json");

  // remove pending request
  Bot.setProperty("pending_deposit_" + requestId, null, "json");

} catch (e) {
  var ADM = [7858948692];
  for (var k=0;k<ADM.length;k++) Bot.sendMessageToChatWithId(ADM[k], "Error in approveDeposit:\n"+(e.stack||e));
  Bot.sendMessage("Oh. Error happened 😢. Bug report was sent");
}
