/*CMD
  command: /start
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
  command: /start
  help: 
  need_reply: false
  auto_retry_time: 
  folder: Main
  answer: 
  keyboard: 
  aliases: 
CMD*/

var admin_id = Bot.getProperty("admin_id");

// 🔗 Referral system
var parts = message.split(" ");
var referrer_id = parseInt(parts[1]);

if (referrer_id && referrer_id != user.telegramid) {
  var old_ref = Bot.getProperty("referrer_" + user.telegramid);
  var reverse_ref = Bot.getProperty("referrer_" + referrer_id);

  if (reverse_ref == user.telegramid) {
    Bot.sendMessage("⚠️ Mutual referrals are not allowed.");
  } else if (!old_ref) {
    Bot.setProperty("referrer_" + user.telegramid, referrer_id, "integer");

    var refCount = Bot.getProperty("referrals_" + referrer_id, 0);
    Bot.setProperty("referrals_" + referrer_id, refCount + 1, "integer");

    Bot.sendMessageToChatWithId(
      referrer_id,
      "👤 A new referral has joined: " + user.first_name + "!"
    );
  }
}

// 📋 Add to user list (record join date only on first join)
var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users)) users = [];

var existing = users.find(u => u.telegramid == user.telegramid);
if (!existing) {
  var joinedDate = User.getProperty("joined_date");
  if (!joinedDate) {
    joinedDate = new Date().toISOString();
    User.setProperty("joined_date", joinedDate);
  }

  users.push({
    telegramid: user.telegramid,
    first_name: user.first_name,
    username: user.username,
    joined_date: joinedDate
  });
  Bot.setProperty("UserList", users, "json");
} else {
  // If already exists, keep previous date
  if (!User.getProperty("joined_date")) {
    User.setProperty("joined_date", existing.joined_date);
  }
}

// 🧩 Keyboard (Earning on top, others 3x3, emoji at the end)
if (user.telegramid == admin_id) {
  // 🛠️ ADMIN keyboard
  Bot.sendKeyboard(
    "/earning 💹\n" +
    "/balance 💰, /deposit 💵, /withdraw 💲\n" +
    "/referral 👥, /history 📜, /about 🌐\n" +
    "/setwallet ⚙️, /setadminwallet, /getadminwallet 👁️\n" +
    "/panel 🧭, /userlist 👤, /support 💬",
    "*👋 Welcome, Admin!*"
  );
} else {
  // 👤 USER keyboard
  Bot.sendKeyboard(
    "/earning 💹\n" +
    "/balance 💰, /deposit 💵, /withdraw 💲\n" +
    "/referral 👥, /history 📜, /about 🌐\n" +
    "/setwallet ⚙️, /support 💬",
    "*👋 Welcome!*"
  );
}
