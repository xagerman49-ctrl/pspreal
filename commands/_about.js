/*CMD
  command: /about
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
  command: /about
  help: Information about the bot’s purpose and operation
  need_reply: false
  folder: Info
CMD*/

Bot.sendMessage(
"📘 *About the Project*\n\n" +
"💼 The platform is built on an *algorithmic trading system* operating in the cryptocurrency market.\n" +
"User deposits are combined into a shared investment portfolio and managed by *automated trading algorithms*.\n\n" +
"📊 The generated profit is calculated by the system and distributed to each participant’s balance *based on a proportional share principle* (approximately 2–3%).\n\n" +
"⚠️ *Disclaimer:*\n" +
"The cryptocurrency market is a highly volatile and risky financial environment. Profit rates may vary depending on market conditions, and stable income is not guaranteed.",
{ parse_mode: "Markdown" }
);
