/*CMD
  command: depositSelect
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
  command: depositSelect
  help: displays the selected amount
  need_reply: false
  folder: Deposit
  type: callback_query
CMD*/

let amount = params;

if (amount == "200+") {
  // Istifadəçidən məbləği manual istə
  Bot.sendMessage("💰 Please enter the amount you want to deposit (minimum 200 USDT):");
  Bot.runCommand("customDepositAmount");
  return;
}

let wallet = Bot.getProperty("adminWallet");
if (!wallet) {
  Bot.sendMessage("⚠️ Admin Wallet not found. Please set it first using /setadminwallet.");
  return;
}

// 💾 Save the date of the last deposit
User.setProperty("lastDepositDate", new Date().toISOString(), "string");

// Information message
Bot.sendMessage(
  "💰 The amount you want to deposit: *" + amount + " USDT*\n\n👇 Send the payment to this address:\n`" +
    wallet +
    "`\n\n✅ After making the payment, press the button below.",
  { parse_mode: "Markdown" }
);

// Inline button (correct format)
Bot.sendInlineKeyboard(
  [
    [{ title: "✅ Confirm Payment", command: "depositPaid " + amount }]
  ],
  "👇 Confirm after completing the payment:"
);
