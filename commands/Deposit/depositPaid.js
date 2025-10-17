/*CMD
  command: depositPaid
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
  command: depositPaid
  help: Payment confirmation
  need_reply: false
  folder: Deposit
  type: callback_query
CMD*/

let amount = params
let admin = 7858948692

Bot.sendMessage("✅ Thank you! Your payment has been confirmed and will be reviewed shortly.")

Api.sendMessage({
  chat_id: admin,
  text:
    "💸 A new payment has been confirmed!\n\n" +
    "👤 User: @" + (user.username || "—") +
    "\n🆔 ID: <code>" + user.telegramid + "</code>" +
    "\n💰 Amount: " + amount + " USDT",
  parse_mode: "HTML"
})

// 🔹 REFERRAL BONUS SYSTEM
try {
  var referrer = Bot.getProperty("referrer_" + user.telegramid)
  var hasDepositedBefore = User.getProperty("hasDepositedBefore")

  if (referrer && !hasDepositedBefore) {
    var refBonus = AdminPanel.getFieldValue({
      panel_name: "AdminInfo",
      field_name: "first_deposit_bonus"
    })

    if (!refBonus || isNaN(refBonus)) refBonus = 5

    var refRes = Libs.ResourcesLib.anotherUserRes("balance", referrer)
    refRes.add(refBonus)

    User.setProperty("hasDepositedBefore", true, "boolean")

    Bot.sendMessageToChatWithId(
      referrer,
      `🎉 Your referral made their first deposit!\n💵 You earned +${refBonus} ${
        bot.currency || "USDT"
      } bonus.`
    )

    var ADMINS = [7858948692]
    for (var i = 0; i < ADMINS.length; i++) {
      Bot.sendMessageToChatWithId(
        ADMINS[i],
        `📢 Referral bonus paid:\n👤 Referrer ID: ${referrer}\n💰 Bonus: ${refBonus} ${
          bot.currency || "USDT"
        }`
      )
    }
  }
} catch (err) {
  Bot.sendMessage("⚠️ An error occurred in the referral bonus system.")
}
