/*CMD
  command: /userlist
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

/*CMD
  command: /userlist
  help: Show all users (admin only)
  need_reply: false
  folder: Admin Panel
  aliases: 👥 userlist
CMD*/

var admin_id = 7858948692;

// ✅ Only admin can access
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can use this command.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("🚫 No users found.");
  return;
}

// 📆 Function to calculate days since join date
function daysSince(dateString) {
  if (!dateString) return 0;
  var joined = new Date(dateString);
  var now = new Date();
  return Math.floor((now - joined) / (1000 * 60 * 60 * 24));
}

// 📅 Format date function (e.g., 2025-10-10 13:25:44)
function formatDate(dateString) {
  if (!dateString) return "—";
  var d = new Date(dateString);
  var date = d.toISOString().split("T")[0];
  var time = d.toTimeString().split(" ")[0];
  return date + " " + time;
}

// 👥 Function to count user referrals
function getReferralCount(user_id) {
  var count = 0;
  for (var i = 0; i < users.length; i++) {
    var ref = Bot.getProperty("referrer_" + users[i].telegramid);
    if (ref && parseInt(ref) === parseInt(user_id)) {
      count++;
    }
  }
  return count;
}

// 🧮 Collect user info
var list = [];
for (var i = 0; i < users.length; i++) {
  var u = users[i];

  var balance = 0;
  try {
    balance = Libs.ResourcesLib.anotherUserRes("balance", u.telegramid).value().toFixed(2);
  } catch (e) {
    balance = "0.00";
  }

  var refCount = getReferralCount(u.telegramid);
  var days = daysSince(u.joined_date);
  var formattedDate = formatDate(u.joined_date);

  list.push({
    first_name: u.first_name || "Unknown",
    telegramid: u.telegramid,
    balance: balance,
    joined_date: formattedDate,
    days: days,
    referrals: refCount
  });
}

// 🔢 Sort by referrals (descending)
list.sort(function(a, b) {
  return b.referrals - a.referrals;
});

// 📊 Send message every 30 users
var pageSize = 30;
var msg = "🏆 *User List (sorted by referral count):*\n\n";

for (var i = 0; i < list.length; i++) {
  var u = list[i];
  msg +=
    (i + 1) + ". 👤 *" + u.first_name + "*\n" +
    "🆔 `" + u.telegramid + "`\n" +
    "💰 Balance: " + u.balance + " USDT\n" +
    "📅 Joined: " + u.joined_date + "\n" +
    "⏰ " + u.days + " days ago\n" +
    "👥 Referrals: " + u.referrals + "\n" +
    "───────────────────\n";

  if ((i + 1) % pageSize === 0 || i === list.length - 1) {
    Bot.sendMessage(msg, { parse_mode: "Markdown" });
    msg = "";
  }
}

Bot.sendMessage("📋 Total users: *" + users.length + "*", { parse_mode: "Markdown" });
