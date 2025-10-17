/*CMD
  command: askDepositAmount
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
  command: askDepositAmount
  help: Asks user for custom deposit amount
  need_reply: false
  type: callback_query
  folder: Deposit
CMD*/

Bot.sendMessage("💰 Please enter the amount you want to deposit (minimum 200 USDT):");
Bot.runCommand("customDepositAmount");
