/*CMD
  command: /panel
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Admin

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 😎admin panel
  group: 
CMD*/

var keyboard = [
  [
    { title: "⚠️ Ban", command: "/ban" },
    { title: "⚠️ Unban", command: "/unban" }
  ],
  [{ title: "Add/Remove Funds", command: "/send-funds" }]
]

Bot.sendInlineKeyboard(
  keyboard,
  "*Welcome. Admin!\nYou can run /setup to edit other values such as: Minimum Withdrawal, Refer commission, Daily bonus amount, Currency Name.*"
)
