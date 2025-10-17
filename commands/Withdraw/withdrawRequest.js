/*CMD
  command: withdrawRequest
  help: 
  need_reply: true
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
  if (!message) {
    Bot.sendMessage("❌ Please enter the amount.");
    return;
  }

  var amount = parseFloat((message + "").trim());
  if (isNaN(amount) || amount <= 0) {
    Bot.sendMessage("❌ Enter a valid amount (for example: 50).");
    return;
  }

  var minimum_withdraw = AdminPanel.getFieldValue({
    panel_name: "AdminInfo",
    field_name: "minimum_withdraw"
  });
  if (!minimum_withdraw) minimum_withdraw = 0;

  var bal = user.balance;
  if (typeof bal !== "number") bal = Libs.ResourcesLib.userRes("balance").value();

  if (amount < minimum_withdraw) {
    Bot.sendMessage("❌ Minimum withdrawal amount: " + minimum_withdraw + " " + (bot.currency || "USDT"));
    return;
  }

  if (bal < amount) {
    Bot.sendMessage("❌ Insufficient funds in your balance. Current balance: " + bal + " " + (bot.currency || "USDT"));
    return;
  }

  // 🔹 CHECK LAST DEPOSIT DATE
  var lastDepositDate = User.getProperty("lastDepositDate");
  var now = new Date();
  var commission = 0;
  var allowed = true;

  if (lastDepositDate) {
    var diffDays = Math.floor((now - new Date(lastDepositDate)) / (1000 * 60 * 60 * 24));

    if (diffDays < 3) {
      Bot.sendMessage("⏳ Only " + (3 - diffDays) + " days have passed since your last deposit. You cannot withdraw until 3 full days have passed.");
      return;
    }

    if (diffDays < 30) {
      commission = amount * 0.15;
      Bot.sendMessage("⚠️ Since 30 days have not passed since your last deposit, a 15% commission (" + commission.toFixed(2) + " " + (bot.currency || "USDT") + ") will be charged.");
    }
  }

  // 🔹 REDUCE BALANCE
  var res = Libs.ResourcesLib.userRes("balance");
  res.add(-(amount + commission));

  var ADMIN_IDS = [7858948692]; // admin IDs
  var request_id = Math.floor(Math.random() * 900000) + 100000;

  var data = {
    id: request_id,
    user_id: user.telegramid,
    username: user.username || "",
    first_name: user.first_name || "",
    amount: amount.toFixed(2),
    commission: commission.toFixed(2),
    wallet: user.wallet || "",
    created: now.toLocaleString()
  };

  Bot.setProperty("withdraw_" + request_id, data, "json");
  Bot.sendMessage("✅ Your withdrawal request has been recorded. The admin will approve it soon.");


  // 🔹 ADD TO HISTORY
  var history = User.getProperty("withdraw_history") || [];
  history.unshift({
    id: request_id,
    amount: data.amount,
    commission: data.commission,
    wallet: data.wallet,
    status: "🕓 Pending",
    date: data.created
  });

  // If more than 10, remove the oldest
  if (history.length > 10) {
    history.pop();
  }

  User.setProperty("withdraw_history", history, "json");

  var text =
    "💼 *New Withdraw Request* (#" + request_id + ")\n\n" +
    "👤 User: " + data.first_name + (data.username ? " (@" + data.username + ")" : "") + "\n" +
    "🆔 Telegram ID: `" + data.user_id + "`\n" +
    "💰 Amount: " + data.amount + " " + (bot.currency || "USDT") + "\n" +
    "💸 Commission: " + data.commission + " " + (bot.currency || "USDT") + "\n" +
    "🔗 Wallet: `" + data.wallet + "`\n\n" +
    "_Please approve or reject._";

  var buttons = [
    [
      { title: "✅ Approve", command: "approveWithdraw " + request_id },
      { title: "❌ Reject", command: "rejectWithdraw " + request_id }
    ]
  ];

  for (var i = 0; i < ADMIN_IDS.length; i++) {
    Bot.sendInlineKeyboardToChatWithId(ADMIN_IDS[i], buttons, text);
  }

} catch (e) {
  var admin_id = Bot.getProperty("admin_id");
  for (var j = 0; j < ADM.length; j++) {
    Bot.sendMessageToChatWithId(ADM[j], "Error in withdrawRequest:\n" + (e && e.stack ? e.stack : String(e)));
  }
  Bot.sendMessage("Oh. Error happened 😢. Bug report was sent");
}
