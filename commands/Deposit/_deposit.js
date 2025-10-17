/*CMD
  command: /deposit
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
  command: /deposit
  help: Deposit menu
  need_reply: false
  folder: Deposit
CMD*/

var wallet = Bot.getProperty("adminWallet");

if (!wallet) {
  Bot.sendMessage("⚠️ Admin Wallet has not been set yet. Please ask the admin to set it first using /setadminwallet.")
  return
}

let buttons = [
  [{ title: "💸 30", command: "depositSelect 30" }],
  [{ title: "💰 50", command: "depositSelect 50" }],
  [{ title: "💵 100", command: "depositSelect 100" }],
  [{ title: "💎 200", command: "depositSelect 200" }],
  [{ title: "💳 200+", command: "askDepositAmount" }]
]

Bot.sendInlineKeyboard(buttons, "💳 Please select the amount you want to deposit:")
