/*CMD
  command: /myid
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /myid
  help: Show your Telegram ID
  need_reply: false
CMD*/

Bot.sendMessage("🆔 Your Telegram ID: `" + user.telegramid + "`", { parse_mode: "Markdown" });
