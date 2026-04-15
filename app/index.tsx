import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, TextInput } from "react-native";

export default function HomeScreen() {

  const [price, setPrice] = useState(100);
  const [history, setHistory] = useState<number[]>([100]);

  const [balance, setBalance] = useState(1000);
  const [holdings, setHoldings] = useState(0);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setPrice(prev => {
        const change = Math.random() * 10 - 5;
        const newPrice = Math.max(1, prev + change);

        setHistory(h => [...h.slice(-10), newPrice]);

        return newPrice;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const buy = () => {
    const qty = Number(amount);
    const cost = qty * price;

    if (cost > balance) return alert("❌ رصيد غير كافي");

    setBalance(balance - cost);
    setHoldings(holdings + qty);
    setAmount("");
  };

  const sell = () => {
    const qty = Number(amount);

    if (qty > holdings) return alert("❌ ما عندك كمية");

    setBalance(balance + qty * price);
    setHoldings(holdings - qty);
    setAmount("");
  };

  return (
    <ScrollView style={{ padding: 20 }}>

      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        📊 Trading App
      </Text>

      <Text style={{ marginTop: 10 }}>
        📈 Price: {price.toFixed(2)}
      </Text>

      {/* رسم بسيط */}
      <Text style={{ marginTop: 20, fontWeight: "bold" }}>
        📊 Chart:
      </Text>

      {history.map((p, i) => (
        <Text key={i}>
          {p.toFixed(2)}
        </Text>
      ))}

      <Text style={{ marginTop: 10 }}>
        💰 Balance: {balance.toFixed(2)}
      </Text>

      <Text>
        📦 Holdings: {holdings}
      </Text>

      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginTop: 10 }}
      />

      <TouchableOpacity onPress={buy} style={{ backgroundColor: "green", padding: 10, marginTop: 10 }}>
        <Text style={{ color: "white", textAlign: "center" }}>BUY</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={sell} style={{ backgroundColor: "red", padding: 10, marginTop: 10 }}>
        <Text style={{ color: "white", textAlign: "center" }}>SELL</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
