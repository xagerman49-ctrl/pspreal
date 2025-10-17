/*CMD
  command: /balance
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Balance

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💰 balance
  group: 
CMD*/

/*CMD
  command: /balance
  help: Displays the user's balance and wallet information
  need_reply: false
  auto_retry_time: 
  folder: Wallet
  answer: 
  keyboard: 
  aliases: 💰 balance, my balance, my account
CMD*/

var balance = Libs.ResourcesLib.userRes("balance");
var wallet = User.getProperty("wallet") || "⚠️ Not set yet";

var currency = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "currency"
});
if (!currency) currency = "USDT";

var text =
"💼 *Balance Information*\n\n" +
"👤 *User:* " + user.first_name + (user.username ? " (@" + user.username + ")" : "") + "\n" +
"🆔 *ID:* `" + user.telegramid + "`\n\n" +
"💰 *Current balance:* " + balance.value().toFixed(2) + " " + currency + "\n\n" +
"💳 *Wallet address:* `" + wallet + "`";

Bot.sendInlineKeyboard(
  [
    [
      { title: "💸 Deposit", command: "/deposit" },
      { title: "💵 Withdraw", command: "/withdraw" }
    ],
    [
      { title: "⚙️ Change wallet", command: "/setwallet" }
    ]
  ],
  text,
  { parse_mode: "Markdown" }
);
