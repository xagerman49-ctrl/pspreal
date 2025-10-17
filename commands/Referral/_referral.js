/*CMD
  command: /referral
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Referral

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 👫 referral
  group: 
CMD*/

/*CMD
  command: /referral
  help:
  need_reply: false
  auto_retry_time:
  folder: Referral
  answer:
  keyboard:
  aliases: 👫 referral
CMD*/

var count = Bot.getProperty("referrals_" + user.telegramid, 0);
var bot_link = "https://t.me/" + bot.name + "?start=" + user.telegramid;

Bot.sendMessage(
  "👥 *Your referral link:*\n" +
  bot_link +
  "\n\n📊 *Total referrals:* " + count +
  "\n\n💬 Invite your friends and earn 5 USDT for each one when they make their first deposit!",
  { parse_mode: "Markdown" }
);
