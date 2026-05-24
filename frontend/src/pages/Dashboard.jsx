import { useEffect, useState } from "react";
import {
  gossip,
  flush,
  resetMesh,
  getMesh,
  getAccounts,
} from "../api/meshApi.js";
import { sendPayment } from "../api/sendApi.js";

export default function Dashboard() {
  const [mesh, setMesh] = useState([]);
  const [accounts, setAccounts] = useState([]);

  const [form, setForm] = useState({
    sender: "A",
    receiver: "B",
    amount: 100,
  });

  const loadData = async () => {
    try {
      const meshRes = await getMesh();
      const accRes = await getAccounts();

      setMesh(meshRes.data);
      setAccounts(accRes.data);
    } catch (err) {
      console.error("Load error:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handle = async (fn, data = null) => {
    try {
      const res = await fn(data);
      console.log("API Response:", res?.data);

      await loadData();
    } catch (err) {
      console.error("API Error:", err);
      alert(err?.response?.data?.error || "Something went wrong");
    }
  };

  const handleInject = () => {
    if (form.sender === form.receiver) {
      return alert("Sender and Receiver cannot be same");
    }

    handle(sendPayment, {
      sender: form.sender,
      receiver: form.receiver,
      amount: Number(form.amount), // 🔥 important
    });
  };

  return (
    <div style={container}>
      {/* DEMO FLOW */}
      <div style={card}>
        <h2>🚀 Demo Flow</h2>

        <div style={{ display: "flex", gap: 10 }}>
          <input
            placeholder="Sender"
            value={form.sender}
            onChange={(e) => setForm({ ...form, sender: e.target.value })}
          />

          <input
            placeholder="Receiver"
            value={form.receiver}
            onChange={(e) => setForm({ ...form, receiver: e.target.value })}
          />

          <input
            type="number"
            value={form.amount}
            onChange={(e) => {
              const val = e.target.value;
              setForm({
                ...form,
                amount: val === "" ? "" : Number(val),
              });
            }}
          />

          <button type="button" onClick={handleInject}>
            Inject
          </button>
        </div>

        <div style={{ marginTop: 10 }}>
          <button type="button" onClick={() => handle(gossip)}>
            Gossip
          </button>

          <button type="button" onClick={() => handle(flush)}>
            Flush
          </button>

          <button type="button" onClick={() => handle(resetMesh)}>
            Reset
          </button>
        </div>
      </div>

      {/* GRID */}
      <div style={{ display: "flex", gap: 20 }}>
        {/* MESH */}
        <div style={card}>
          <h3>📡 Mesh Devices</h3>

          {mesh.map((d, i) => (
            <div key={i} style={device(d)}>
              <b>{d.id}</b>
              <br />
              Packets: {d.packets.length}
              <br />
              {d.hasInternet ? "🌐 4G" : "📴 Offline"}
            </div>
          ))}
        </div>

        {/* ACCOUNTS */}
        <div style={card}>
          <h3>🏦 Account Balances</h3>

          {accounts.map((a) => (
            <div key={a.accountId} style={account}>
              <b>{a.accountId}</b> → ₹{a.balance}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const container = {
  background: "#0a0a0a",
  color: "#00ff9f",
  minHeight: "100vh",
  padding: 20,
};

const card = {
  background: "#111",
  padding: 15,
  borderRadius: 10,
  marginBottom: 20,
};

const device = (d) => ({
  padding: 10,
  marginBottom: 10,
  borderRadius: 8,
  background: d.hasInternet
    ? "#013220"
    : d.packets.length > 0
      ? "#1a237e" // highlight active devices
      : "#222",
});

const account = {
  padding: 10,
  borderBottom: "1px solid #333",
};
