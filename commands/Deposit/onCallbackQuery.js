/*CMD
  command: onCallbackQuery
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

/*CMD
  command: onCallbackQuery
  help: Handles all callback queries
  need_reply: false
CMD*/

var data = data.message;
var query = message;
var parts = query.split(" ");
var action = parts[0];
var user = user.telegramid;
var admin_id = Bot.getProperty("admin_id");

if (action == "confirmPayment") {
  var amount = parts[1];
  Api.sendMessage({
    chat_id: admin,
    text: "💸 A new payment has been confirmed!\n\n👤 User ID: " + user + "\n💰 Amount: " + amount + " USDT"
  });

  Bot.sendMessage("✅ Thank you! Your payment has been confirmed and will be reviewed shortly.");
}
