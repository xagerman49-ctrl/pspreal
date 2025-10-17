/*CMD
  command: /withdraw
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Withdraw

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 💲withdraw
  group: 
CMD*/

// /withdraw
try {
  var minimum_withdraw = AdminPanel.getFieldValue({
    panel_name: "AdminInfo",
    field_name: "minimum_withdraw"
  })

  if (!user || !user.wallet) {
    Bot.sendMessage(
      "❌ Your wallet address is not set. Add it with `/setwallet`."
    )
    return
  }

  if (!minimum_withdraw) {
    Bot.sendMessage(
      "⚠️ The minimum withdrawal amount has not been set by the admin."
    )
    return
  }

  var userBalance =
    typeof user.balance === "number"
      ? user.balance
      : Bot.getProperty("balance_" + (user.telegramid || user.id), 0)
  if (userBalance === undefined) userBalance = 0

  if (userBalance < minimum_withdraw) {
    Bot.sendMessage(
      "❌ Your balance is not sufficient for the minimum withdrawal. Minimum: " +
        minimum_withdraw +
        " " +
        (bot.currency || "USDT")
    )
    return
  }

  Bot.sendMessage("📤 Please enter the amount you want to withdraw:")
  Bot.runCommand("withdrawRequest")
} catch (e) {
  // if an error occurs here, send it to the admin
  Bot.getProperty("admin_id"); // <-- admin IDs go here
  for (var i = 0; i < ADMINS.length; i++) {
    Bot.sendMessageToChatWithId(
      ADMINS[i],
      "Error in /withdraw:\n" + (e && e.stack ? e.stack : String(e))
    )
  }
  Bot.sendMessage("Oh. Error happened 😢. Bug report was sent")
}
