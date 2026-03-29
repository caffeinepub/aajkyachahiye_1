import { Link } from "@tanstack/react-router";
import { useId, useState } from "react";
import {
  useGetAllDemands,
  useGetAllWorkers,
  useGetTodayDemandCounts,
} from "../hooks/useQueries";

const ADMIN_PASSWORD = "admin123";

function formatTime(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  const d = new Date(ms);
  return d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
}

export default function Admin() {
  const uid = useId();
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const { data: demands, isLoading: demandsLoading } = useGetAllDemands();
  const { data: workers, isLoading: workersLoading } = useGetAllWorkers();
  const { data: counts } = useGetTodayDemandCounts();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Galat password! Dobara try karein.");
    }
  };

  if (!authenticated) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "#f5f7fb" }}
      >
        <div
          className="bg-white rounded-xl p-8 w-full"
          style={{ maxWidth: 400, boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}
        >
          <div
            className="text-center text-white rounded-lg py-4 px-6 mb-6"
            style={{ background: "linear-gradient(135deg, #0a7cff, #005edb)" }}
          >
            <h1 className="text-xl font-bold">🔒 Admin Panel</h1>
            <p className="text-sm opacity-80">AajKyaChahiye</p>
          </div>
          <form onSubmit={handleLogin} data-ocid="admin.panel">
            <div className="mb-4">
              <label
                htmlFor={`${uid}-pw`}
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                Password
              </label>
              <input
                id={`${uid}-pw`}
                type="password"
                className="w-full px-3 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Admin password dalein"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-ocid="admin.input"
              />
            </div>
            {error && (
              <p
                className="text-sm text-red-500 mb-3"
                data-ocid="admin.error_state"
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-md font-bold text-white"
              style={{ background: "#0a7cff" }}
              data-ocid="admin.submit_button"
            >
              Login Kare
            </button>
          </form>
          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-primary hover:underline">
              ← Wapas Home par jaye
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#f5f7fb" }}>
      <header
        className="text-white py-6 px-5 text-center"
        style={{ background: "linear-gradient(135deg, #0a7cff, #005edb)" }}
      >
        <h1 className="text-xl font-bold">🔐 Admin Dashboard</h1>
        <p className="text-sm opacity-80">AajKyaChahiye • Ludhiana</p>
      </header>

      <main className="mx-auto px-4 py-6" style={{ maxWidth: 900 }}>
        <div className="mb-4">
          <Link
            to="/"
            className="text-sm font-semibold"
            style={{ color: "#0a7cff" }}
            data-ocid="admin.link"
          >
            ← Home par wapas jaye
          </Link>
        </div>

        {/* Demand Counts */}
        <div
          className="bg-white rounded-xl p-5 mb-5"
          style={{ boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}
        >
          <h2 className="text-base font-bold mb-3" style={{ color: "#0a7cff" }}>
            📊 Aaj ki Demand Counts
          </h2>
          <div className="flex flex-wrap gap-2">
            {counts && counts.length > 0 ? (
              counts.map(([service, count]) => (
                <span
                  key={service}
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ background: "#e6f0ff", color: "#0a7cff" }}
                >
                  {Number(count)} {service.toLowerCase()}
                </span>
              ))
            ) : (
              <span className="text-sm text-gray-400">
                Aaj koi demand nahi ayi abhi tak
              </span>
            )}
          </div>
        </div>

        {/* Customer Demands Table */}
        <div
          className="bg-white rounded-xl p-5 mb-5 overflow-x-auto"
          style={{ boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}
          data-ocid="demands.table"
        >
          <h2 className="text-base font-bold mb-3" style={{ color: "#0a7cff" }}>
            📋 Customer Demands ({demands?.length ?? 0})
          </h2>
          {demandsLoading ? (
            <p
              className="text-sm text-gray-400"
              data-ocid="demands.loading_state"
            >
              Loading...
            </p>
          ) : !demands || demands.length === 0 ? (
            <p
              className="text-sm text-gray-400"
              data-ocid="demands.empty_state"
            >
              Abhi tak koi demand nahi aayi
            </p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ background: "#e6f0ff" }}>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    #
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Naam
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Phone
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Service
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Details
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...demands]
                  .sort((a, b) => Number(b.timestamp - a.timestamp))
                  .map((d, i) => (
                    <tr
                      key={String(d.id)}
                      style={{ background: i % 2 === 0 ? "#fff" : "#f9fbff" }}
                      data-ocid="demands.row"
                    >
                      <td className="p-2 text-gray-400">{i + 1}</td>
                      <td className="p-2 font-medium">{d.name}</td>
                      <td className="p-2">{d.phone}</td>
                      <td className="p-2">
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-semibold"
                          style={{ background: "#e6f0ff", color: "#0a7cff" }}
                        >
                          {d.service}
                        </span>
                      </td>
                      <td className="p-2 text-gray-600 max-w-xs truncate">
                        {d.details || "–"}
                      </td>
                      <td className="p-2 text-gray-400 text-xs whitespace-nowrap">
                        {formatTime(d.timestamp)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Workers Table */}
        <div
          className="bg-white rounded-xl p-5 mb-5 overflow-x-auto"
          style={{ boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}
          data-ocid="workers.table"
        >
          <h2 className="text-base font-bold mb-3" style={{ color: "#0a7cff" }}>
            👷 Registered Workers ({workers?.length ?? 0})
          </h2>
          {workersLoading ? (
            <p
              className="text-sm text-gray-400"
              data-ocid="workers.loading_state"
            >
              Loading...
            </p>
          ) : !workers || workers.length === 0 ? (
            <p
              className="text-sm text-gray-400"
              data-ocid="workers.empty_state"
            >
              Abhi tak koi worker register nahi hua
            </p>
          ) : (
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ background: "#e6f0ff" }}>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    #
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Naam
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Phone
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Service
                  </th>
                  <th
                    className="text-left p-2 text-xs font-bold"
                    style={{ color: "#0a7cff" }}
                  >
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...workers]
                  .sort((a, b) => Number(b.timestamp - a.timestamp))
                  .map((w, i) => (
                    <tr
                      key={String(w.id)}
                      style={{ background: i % 2 === 0 ? "#fff" : "#f9fbff" }}
                      data-ocid="workers.row"
                    >
                      <td className="p-2 text-gray-400">{i + 1}</td>
                      <td className="p-2 font-medium">{w.name}</td>
                      <td className="p-2">{w.phone}</td>
                      <td className="p-2">
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-semibold"
                          style={{ background: "#e6f0ff", color: "#0a7cff" }}
                        >
                          {w.service}
                        </span>
                      </td>
                      <td className="p-2 text-gray-400 text-xs whitespace-nowrap">
                        {formatTime(w.timestamp)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      <footer className="text-center text-sm text-gray-400 py-6">
        © 2026 AajKyaChahiye • Ludhiana
      </footer>
    </div>
  );
}
