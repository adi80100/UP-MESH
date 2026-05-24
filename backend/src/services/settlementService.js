import Account from "../models/Account.js";
import Transaction from "../models/Transaction.js";

export const settle = async (data, hash) => {

  // 🔥 ensure amount is valid number
  const amount = Number(data.amount);

  if (!amount || amount <= 0) {
    throw new Error("Invalid amount");
  }

  // 🔥 prevent duplicates
  const exists = await Transaction.findOne({ packetHash: hash });
  if (exists) {
    return { outcome: "DUPLICATE" };
  }

  let from = await Account.findOne({ accountId: data.sender });
  let to = await Account.findOne({ accountId: data.receiver });

  if (!from || !to) throw new Error("Account missing");

  if (from.balance < amount) {
    throw new Error("Insufficient funds");
  }

  // 🔥 correct numeric update
  from.balance = Number(from.balance) - amount;
  to.balance = Number(to.balance) + amount;

  await from.save();
  await to.save();

  return await Transaction.create({
    packetHash: hash,
    sender: data.sender,
    receiver: data.receiver,
    amount: amount
  });
};