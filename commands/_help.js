/*CMD
  command: /help
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: help
  group: 
CMD*/

if (request.command === "/help") {
  Bot.sendMessage("🤖 Welcome! Here is some help info.\nYou can also send feedback to admin using the button below.");

  // Inline button əlavə et
  Bot.sendInlineKeyboard(
    [[{ title: "Send Feedback", command: "/feedback" }]],
    "📣 Press the button to send your feedback to admin."
  );
}
