/*CMD
  command: /earning
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Bonus

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

/*CMD
  command: /earning
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 
CMD*/

// 💹 Başlangıç bildirimi
Bot.sendMessage("💹 Calculating daily earnings... ⏳");
Api.sendChatAction({ chat_id: chat.chatid, action: "typing" });

// 🔹 Admin panelden gelen veriler
var percent = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "bonus"
});
var currency = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "currency"
});
var cooldownHours = AdminPanel.getFieldValue({
  panel_name: "AdminInfo",
  field_name: "bonus_cooldown"
});

if (!percent || isNaN(percent)) percent = 10;
if (!cooldownHours || isNaN(cooldownHours)) cooldownHours = 24; // default 24h

var balance = Libs.ResourcesLib.userRes("balance");
var lastTime = User.getProperty("lastDailyBonusTime") || 0;
var now = Date.now();
var cooldownMs = cooldownHours * 60 * 60 * 1000;

// 🔹 Cooldown kontrolü
if (now - lastTime < cooldownMs) {
  var remaining = cooldownMs - (now - lastTime);
  var hours = Math.floor(remaining / (1000 * 60 * 60));
  var mins = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  Bot.sendMessage("⏳ Please wait " + hours + " hours and " + mins + " minutes.");
  return;
}

// 🔹 Kullanıcının referallarını al
var referrals = Bot.getProperty("user_referrals_" + user.telegramid, []);
if (!referrals || referrals.length == 0) referrals = [];

// 🔹 Yalnız depozit edən referalları say
var activeRefs = 0;
for (var i = 0; i < referrals.length; i++) {
  var ref_id = referrals[i];
  var refBalance = Libs.ResourcesLib.anotherUserRes("balance", ref_id);
  if (refBalance.value() >= 30) {  // 30 və yuxarı balans varsa aktiv say
    activeRefs++;
  }
}

// 🔹 Referal sayısına göre faiz oranı belirle
if (activeRefs >= 10) {
  percent = 3.5; // 10+ aktiv referal
} else if (activeRefs >= 5) {
  percent = 3; // 5–9 aktiv referal
} else {
  percent = 2; // 0–4 aktiv referal
}

// 🔹 Minimum balans kontrolü
if (balance.value() < 30) {
  Bot.sendMessage("⚠️ Your balance must be at least 30 " + currency + " to claim daily earnings.");
  return;
}

// 🔹 Günlük kazanç hesapla
var bonusAmount = balance.value() * (percent / 100);
if (bonusAmount <= 0) bonusAmount = 0.1;
balance.add(bonusAmount);
User.setProperty("lastDailyBonusTime", now, "integer");

// 🎯 Level 1 referral kazancı
var ref1_id = Bot.getProperty("referrer_" + user.telegramid);
if (ref1_id) {
  var ref1Bonus = bonusAmount * 0.05;
  var ref1Res = Libs.ResourcesLib.anotherUserRes("balance", ref1_id);
  ref1Res.add(ref1Bonus);

  Bot.sendMessageToChatWithId(
    ref1_id,
    `🔄 Your Level 1 referral (${user.first_name}) earned a daily profit!\n💵 You earned +${ref1Bonus.toFixed(2)} ${currency}`
  );

  // 🎯 Level 2 referral kazancı
  var ref2_id = Bot.getProperty("referrer_" + ref1_id);
  if (ref2_id) {
    var ref2Bonus = bonusAmount * 0.02;
    var ref2Res = Libs.ResourcesLib.anotherUserRes("balance", ref2_id);
    ref2Res.add(ref2Bonus);

    Bot.sendMessageToChatWithId(
      ref2_id,
      `🔄 Your Level 2 referral (${user.first_name}) earned a daily profit!\n💵 You earned +${ref2Bonus.toFixed(2)} ${currency}`
    );
  }
}

// 🔹 Sonuç mesajı
Bot.sendMessage(
  `✅ *Daily earnings successfully added!*\n\n` +
  `👥 *Active referrals:* ${activeRefs}\n` +
  `📈 *Rate:* ${percent}%\n` +
  `💰 *Your profit:* +${bonusAmount.toFixed(2)} ${currency}\n` +
  `💵 *New balance:* ${balance.value().toFixed(2)} ${currency}\n\n` +
  `⏰ You can claim again after ${cooldownHours} hours.`,
  { parse_mode: "Markdown" }
);
