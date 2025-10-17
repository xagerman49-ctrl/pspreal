/*CMD
  command: track
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 🧠 Referral tracking code

function doTouchOwnLink() {
  Bot.sendMessage("*❌ You cannot click on your own referral link!*");
}

function doAlreadyAttracted() {
  Bot.sendMessage("*📢 You have already started the bot!*");
}

function onAttracted(refUser) {
  // If a new user came through someone’s referral
  User.setProperty("referred_by", refUser.telegramid, "integer");

  // Increase referral count
  let refs = refUser.refList || [];
  refs.push(user.telegramid);
  refUser.refList = refs;

  // Save refUser data
  Bot.setProperty("user_" + refUser.telegramid, refUser, "json");

  // Send bonus or notification if needed
  Bot.sendMessageToChatWithId(
    refUser.telegramid,
    `👥 You gained a new referral: [${user.first_name}](tg://user?id=${user.telegramid})`,
    { parse_mode: "Markdown" }
  );
}

// Main referral tracking function
Libs.ReferralLib.track({
  onTouchOwnLink: doTouchOwnLink,
  onAttracted: onAttracted,
  onAlreadyAttracted: doAlreadyAttracted
});
