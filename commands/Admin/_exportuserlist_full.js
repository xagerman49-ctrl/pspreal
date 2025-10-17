/*CMD
  command: /exportuserlist_full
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
  command: /exportuserlist_full
  help: Export COMPLETE user data + restore script (admin only)
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can use this command.");
  return;
}

var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users) || users.length === 0) {
  Bot.sendMessage("🚫 No users found.");
  return;
}

// helper: days since joined
function daysSince(dateString) {
  if (!dateString) return 0;
  var joined = new Date(dateString);
  var now = new Date();
  return Math.floor((now - joined) / (1000 * 60 * 60 * 24));
}

// helper: referral count (based on referrer_<id> properties)
function getReferralCount(user_id) {
  var count = 0;
  for (var i = 0; i < users.length; i++) {
    if (Bot.getProperty("referrer_" + users[i].telegramid) == user_id) {
      count++;
    }
  }
  return count;
}

// gather export objects
var exportArr = [];
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var bal = Libs.ResourcesLib.anotherUserRes("balance", u.telegramid).value();
  var ref = Bot.getProperty("referrer_" + u.telegramid) || null;

  exportArr.push({
    telegramid: u.telegramid,
    username: u.username || "",
    first_name: u.first_name || "",
    joined_date: u.joined_date || "",
    balance: Number(Number(bal).toFixed(2)), // number with 2 decimals
    referrer: ref,                            // who referred this user (telegramid) or null
    referrals: getReferralCount(u.telegramid),// computed referral count (for info)
    days: daysSince(u.joined_date)            // computed days since joined (for info)
  });
}

// pretty JSON of users
var usersJSON = JSON.stringify(exportArr, null, 2);

// Build restore script (admin will paste this into NEW bot as a command and run it)
var restoreScript = "/*\n Paste the whole block below into a NEW bot command (example: /restore_users)\n Run that command AS ADMIN once to restore UserList, referrer_ props and balances.\n IMPORTANT: run on a fresh/new bot (or ensure balances are zero) to avoid duplicating amounts.\n*/\n\n";
restoreScript += "var users = " + usersJSON + ";\n\n";
restoreScript += "Bot.setProperty('UserList', users, 'json');\n";
restoreScript += "for (var i = 0; i < users.length; i++) {\n";
restoreScript += "  var u = users[i];\n";
restoreScript += "  if (u.referrer) Bot.setProperty('referrer_' + u.telegramid, u.referrer);\n";
restoreScript += "  var res = Libs.ResourcesLib.anotherUserRes('balance', u.telegramid);\n";
restoreScript += "  if (u.balance) res.add(u.balance); // adds balance (safe on fresh bots)\n";
restoreScript += "}\n";
restoreScript += "Bot.sendMessage('✅ Restore complete. Users restored: ' + users.length);\n";

// send to admin (as code block)
Bot.sendMessage("🧾 *EXPORT READY*\n\nCopy and paste the following script into the new bot as instructed:\n\n<code>" + restoreScript + "</code>", { parse_mode: "HTML" });
