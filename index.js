const admin = require("firebase-admin");
const serviceAccount = require("./service-account.json");

// APNA FIREBASE DATABASE URL YAHAN DAALO
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://ludo-e8ffb-default-rtdb.firebaseio.com"
});

const db = admin.database();
const requestsRef = db.ref("requests");

console.log("SagarTech Ludo Server is running...");

requestsRef.on("child_added", async (snapshot) => {
  const req = snapshot.val();
  const reqId = snapshot.key;
  
  if (req.action === "ROLL") {
      const randomDice = Math.floor(Math.random() * 6) + 1;
      // req.roomId se har chatroom ka alag data save hoga
      await db.ref(`rooms/${req.roomId}`).update({
          diceResult: randomDice
      });
  }
  await requestsRef.child(reqId).remove();
});
