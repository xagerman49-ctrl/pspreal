/*CMD
  command: /confirmDeposit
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
  command: /confirm_deposit
  help: Confirm selected deposit amount
  need_reply: false
  folder: Deposit
CMD*/

let parts = params.split(" ");
let amount = parts[0];
let wallet = Bot.getProperty("adminWallet");
let admin = 7858948692; // ADMIN ID (sən dediyin kimi)

Bot.sendMessage("💰 Yatırmaq istədiyiniz məbləğ: " + amount + " USDT\n\n👇 Ödənişi bu ünvana göndərin:\n<code>" + wallet + "</code>\n\n✅ Ödəniş etdikdən sonra təsdiq düyməsinə basın.", {
  parse_mode: "HTML",
  reply_markup: { inline_keyboard: [[{ text: "✅ Ödənişi təsdiqlə", callback_data: "confirmPayment " + amount }]] }
});
