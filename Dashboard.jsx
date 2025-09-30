
import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const PASSWORD = "Rider@2024";

const data = [
  { city: "Dubai", month: "Jan 2024", fleet: 120, riders: 110, onboarded: 15, orders: 48000, deliveries: 47200, avg: 429.1 },
  { city: "Ajman", month: "Jan 2024", fleet: 95, riders: 88, onboarded: 10, orders: 30200, deliveries: 29800, avg: 338.6 },
  { city: "Sharjah", month: "Jan 2024", fleet: 85, riders: 79, onboarded: 8, orders: 27500, deliveries: 26900, avg: 340.5 },
  { city: "Ras al Khaimah", month: "Jan 2024", fleet: 60, riders: 55, onboarded: 5, orders: 18900, deliveries: 18600, avg: 338.2 },
  { city: "Umm Al Quwain", month: "Jan 2024", fleet: 45, riders: 42, onboarded: 4, orders: 14300, deliveries: 14100, avg: 335.7 },
  { city: "Abu Dhabi", month: "Jan 2024", fleet: 140, riders: 128, onboarded: 17, orders: 51000, deliveries: 50500, avg: 394.5 },
  { city: "Al Ain", month: "Jan 2024", fleet: 78, riders: 70, onboarded: 9, orders: 23300, deliveries: 22900, avg: 327.1 },
];

export default function Dashboard() {
  const [access, setAccess] = useState(false);
  const [input, setInput] = useState("");

  if (!access) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="p-6 bg-white shadow-lg rounded-xl w-full max-w-sm">
          <h2 className="text-xl font-bold mb-4 text-center">Enter Password</h2>
          <Input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Password"
            className="mb-4"
          />
          <button
            className="bg-black text-white px-4 py-2 w-full rounded hover:bg-gray-800"
            onClick={() => input === PASSWORD && setAccess(true)}
          >
            Unlock Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4">City-Wise Delivery Dashboard (Demo)</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map((item, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <h2 className="text-lg font-semibold mb-2">{item.city} — {item.month}</h2>
              <ul className="text-sm space-y-1">
                <li>Fleet Size: {item.fleet}</li>
                <li>Active Riders: {item.riders}</li>
                <li>Onboarded Riders: {item.onboarded}</li>
                <li>Orders: {item.orders.toLocaleString()}</li>
                <li>Deliveries: {item.deliveries.toLocaleString()}</li>
                <li>Avg Delivery/Rider: {item.avg}</li>
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
