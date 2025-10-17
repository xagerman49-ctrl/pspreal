/*CMD
  command: /restore_users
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
  command: /restore_users
  help: Restore all user data from exported backup
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can run this command.");
  return;
}

// 🔽 Paste the exported users array below 🔽

var users = [
  {
    "telegramid": 7858948692,
    "username": "",
    "first_name": "John",
    "joined_date": "10/8/2025, 11:49:10 AM",
    "balance": 334.91,
    "referrer": null,
    "referrals": 1,
    "days": 1
  },
  {
    "telegramid": 6039088340,
    "username": "",
    "first_name": "igor",
    "joined_date": "10/8/2025, 11:58:36 AM",
    "balance": 289.44,
    "referrer": 7858948692,
    "referrals": 1,
    "days": 1
  },
  {
    "telegramid": 7562422046,
    "username": "",
    "first_name": "İlham",
    "joined_date": "10/8/2025, 12:35:11 PM",
    "balance": 115.78,
    "referrer": 6039088340,
    "referrals": 0,
    "days": 1
  },
  {
    "telegramid": 5686184220,
    "username": "",
    "first_name": "Rustem",
    "joined_date": "2025-10-09T10:50:37.628Z",
    "balance": 5.2,
    "referrer": null,
    "referrals": 0,
    "days": 0
  }
];

// 🔼 End of pasted data 🔼


// ✅ Restoring data
if (!users || !Array.isArray(users)) {
  Bot.sendMessage("⚠️ No user data found in script!");
  return;
}

// 1️⃣ Set UserList
Bot.setProperty("UserList", users, "json");

// 2️⃣ Set referrers
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  if (u.referrer) {
    Bot.setProperty("referrer_" + u.telegramid, u.referrer);
  }
}

// 3️⃣ Set balances (accurately)
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var res = Libs.ResourcesLib.anotherUserRes("balance", u.telegramid);
  res.set(u.balance); // ✅ restores balance (does not add)
}

Bot.sendMessage("✅ Restore complete!\n👥 Users restored: " + users.length + "\n💰 Balances and referrers set successfully.");
