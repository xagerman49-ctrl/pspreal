/*CMD
  command: /export_full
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
  command: /export_full
  help: Export FULL bot data (admin only). Produces chunked JSON you must save securely.
  need_reply: false
  folder: Admin Panel
CMD*/

var admin_id = Bot.getProperty("admin_id");
if (user.telegramid != admin_id) {
  Bot.sendMessage("❌ Only admin can use this command.");
  return;
}

// 1) Collect user list
var users = Bot.getProperty("UserList", []);
if (!Array.isArray(users)) users = [];

// 2) Collect per-user details: balance, referrer, referrals, wallet_... if exists
var exportArr = [];
for (var i = 0; i < users.length; i++) {
  var u = users[i];
  var uid = u.telegramid;

  // balance (try/catch safe)
  var bal = 0;
  try {
    bal = Libs.ResourcesLib.anotherUserRes("balance", uid).value();
  } catch (e) {
    bal = 0;
  }

  // referrer and referrals count and wallet (if you store wallet as "wallet_<id>")
  var referrer = Bot.getProperty("referrer_" + uid);
  var referralsCount = Bot.getProperty("referrals_" + uid) || 0;
  var wallet = Bot.getProperty("wallet_" + uid) || null; // adjust key name if different

  exportArr.push({
    telegramid: uid,
    username: u.username || "",
    first_name: u.first_name || "",
    joined_date: u.joined_date || (User.getProperty("joined_date") || ""),
    balance: Number(Number(bal).toFixed(8)), // keep decimals
    referrer: referrer === undefined ? null : String(referrer),
    referrals: Number(referralsCount),
    wallet: wallet // WARNING: do not export private keys here. This should be public address only.
  });
}

// 3) Collect other bot-level properties you want to backup (example keys)
var meta = {
  bot_name: Bot.getProperty("bot_name") || Bot.getProperty("botUsername") || "",
  admin_id: admin_id,
  admin_wallet: Bot.getProperty("admin_wallet") || null,
  created_at: new Date().toISOString(),
  users_count: exportArr.length
};

// 4) Build final object
var fullBackup = {
  meta: meta,
  users: exportArr
};

// 5) Stringify and chunk into safe message sizes (≈3500 chars per chunk)
var jsonStr = JSON.stringify(fullBackup, null, 2);
var chunkSize = 3500;
var chunks = [];
for (var p = 0; p < jsonStr.length; p += chunkSize) {
  chunks.push(jsonStr.substring(p, p + chunkSize));
}

// 6) Send chunks to admin with instructions
Bot.sendMessage("🧾 FULL EXPORT READY\n\n*Important:* Copy ALL messages below in order and save them into a single file (e.g., backup.json). Then encrypt that file (7zip / VeraCrypt / GPG) and store offline/cloud in encrypted form.\n\nTotal chunks: " + chunks.length, { parse_mode: "Markdown" });

for (var i = 0; i < chunks.length; i++) {
  // wrap in codeblock so copy is safe
  Bot.sendMessage("---- CHUNK " + (i+1) + "/" + chunks.length + " ----\n\n<code>" + chunks[i] + "</code>", { parse_mode: "HTML" });
}

Bot.sendMessage("✅ Export complete. After saving the file, verify it by concatenating chunks and parsing JSON locally.");
