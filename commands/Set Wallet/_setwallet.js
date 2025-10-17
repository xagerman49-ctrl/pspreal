/*CMD
  command: /setwallet
  help: 
  need_reply: true
  auto_retry_time: 
  folder: Set Wallet
  answer: *Please Enter Your Wallet Address.*

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("wallet", message, "string")
Bot.sendMessage("*✏️☑️ Wallet set To :* " + message + "")
