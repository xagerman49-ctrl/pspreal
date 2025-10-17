/*CMD
  command: /restore_data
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
  command: /restore_data
  help: Restore UserList, referrers, wallets and meta. Paste full JSON inside the users variable.
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can run this.");
  return;
}

// 🔽 PASTE the full backup JSON object here (or only .users array)
// Example: var fullBackup = { meta: {...}, users: [ {...}, ... ] };
var fullBackup = {
  // paste full JSON content from backup.json here
};

// Safety checks
if (!fullBackup || !fullBackup.users || !Array.isArray(fullBackup.users)) {
  Bot.sendMessage("⚠️ Invalid backup structure. Ensure you pasted the full JSON object with .users array.");
  return;
}

var users = fullBackup.users;

// 1) set UserList property
Bot.setProperty("UserList", users, "json");

// 2) set per-user referrer/referrals/wallet and joined_date properties
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var uid = u.telegramid;

  if (u.referrer !== null && u.referrer !== undefined) {
    Bot.setProperty("referrer_" + uid, String(u.referrer));
  } else {
    Bot.setProperty("referrer_" + uid, null);
  }

  Bot.setProperty("referrals_" + uid, Number(u.referrals || 0));

  if (u.wallet) {
    // wallet expected to be PUBLIC address only. DO NOT put private keys here.
    Bot.setProperty("wallet_" + uid, u.wallet);
  }

  // set joined_date in User property (so /start won't override)
  if (u.joined_date) {
    // also set in User storage for that telegram id — BUT we must emulate User.setProperty which is per user session:
    // Bots.Business User.setProperty targets current user only. We cannot set other users' User.properties directly.
    // So we also keep joined_date inside UserList item (it's part of users array) which /userlist reads.
    // For safety, we won't try to call User.setProperty for other users here.
  }
}

Bot.sendMessage("✅ Data restore complete. Users restored: " + users.length);
