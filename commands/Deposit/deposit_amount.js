/*CMD
  command: deposit_amount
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

// deposit_amount
try {
  var amount = parseFloat(params);
  if (!amount || isNaN(amount) || amount <= 0) {
    Bot.sendMessage("⚠️ Invalid amount selected.");
    return;
  }

  var wallet = Bot.getProperty("admin_wallet");
  if (!wallet) {
    Bot.sendMessage("⚠️ Admin wallet address not set. Please contact the admin.");
    return;
  }

  // unique request id
  var requestId = Math.floor(Math.random()*900000)+100000;

  var pending = {
    id: requestId,
    user_id: user.telegramid,
    username: user.username || "",
    first_name: user.first_name || "",
    amount: amount,
    wallet: wallet,
    created: new Date().toLocaleString()
  };

  Bot.setProperty("pending_deposit_" + requestId, pending, "json");

  var text = "📥 *Deposit Details*\n\n" +
    "💰 Amount: *" + amount + " " + (bot.currency || "USDT") + "*\n" +
    "🔗 Payment Address:\n`" + wallet + "`\n\n" +
    "After making the payment, please press the button below.";

  var buttons = [
    [
      { title: "✅ Confirm Payment", command: "confirm_deposit " + requestId },
      { title: "❌ Cancel", command: "cancel_deposit " + requestId }
    ]
  ];

  Bot.sendInlineKeyboard(buttons, text);

} catch (e) {
  var ADM = [7858948692];
  for (var i=0;i<ADM.length;i++) Bot.sendMessageToChatWithId(ADM[i], "Error in deposit_amount:\n"+(e.stack||e));
  Bot.sendMessage("Oh. An error occurred 😢. Bug report has been sent.");
}
