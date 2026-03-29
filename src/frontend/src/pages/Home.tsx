import { Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import {
  useGetTodayDemandCounts,
  useRegisterWorker,
  useSubmitDemand,
} from "../hooks/useQueries";

const SERVICES_DEMAND = ["Plumber", "Electrician", "Mechanic", "Job", "Other"];
const SERVICES_WORKER = ["Plumber", "Electrician", "Mechanic"];

function Card({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`bg-white rounded-xl p-5 mb-5 ${className}`}
      style={{ boxShadow: "0 5px 15px rgba(0,0,0,0.05)" }}
    >
      {children}
    </div>
  );
}

function FieldInput({
  label,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
}) {
  return (
    <div className="mb-3">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-gray-700 mb-1"
      >
        {label}
      </label>
      <input
        id={id}
        className="w-full px-3 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:bg-gray-50"
        {...props}
      />
    </div>
  );
}

function FieldSelect({
  label,
  id,
  options,
  value,
  onChange,
}: {
  label: string;
  id: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mb-3">
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-gray-700 mb-1"
      >
        {label}
      </label>
      <select
        id={id}
        className="w-full px-3 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function Home() {
  const uid = useId();
  const [dName, setDName] = useState("");
  const [dPhone, setDPhone] = useState("");
  const [dService, setDService] = useState("Plumber");
  const [dDetails, setDDetails] = useState("");
  const [dSuccess, setDSuccess] = useState(false);

  const [wName, setWName] = useState("");
  const [wPhone, setWPhone] = useState("");
  const [wService, setWService] = useState("Plumber");
  const [wSuccess, setWSuccess] = useState(false);

  const { data: demandCounts, isLoading: countsLoading } =
    useGetTodayDemandCounts();
  const submitDemand = useSubmitDemand();
  const registerWorker = useRegisterWorker();

  const handleDemandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dName.trim() || !dPhone.trim()) {
      toast.error("Naam aur mobile number zaroori hai");
      return;
    }
    try {
      await submitDemand.mutateAsync({
        name: dName,
        phone: dPhone,
        service: dService,
        details: dDetails,
      });
      const msg = `Customer Demand:\nName: ${dName}\nPhone: ${dPhone}\nService: ${dService}\nDetails: ${dDetails}`;
      window.open(
        `https://wa.me/917804873508?text=${encodeURIComponent(msg)}`,
        "_blank",
      );
      setDName("");
      setDPhone("");
      setDService("Plumber");
      setDDetails("");
      setDSuccess(true);
      toast.success("Demand submit ho gayi! WhatsApp khul raha hai...");
      setTimeout(() => setDSuccess(false), 5000);
    } catch {
      toast.error("Kuch gadbad ho gayi, dobara try karein");
    }
  };

  const handleWorkerRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wName.trim() || !wPhone.trim()) {
      toast.error("Naam aur mobile number zaroori hai");
      return;
    }
    try {
      await registerWorker.mutateAsync({
        name: wName,
        phone: wPhone,
        service: wService,
      });
      const msg = `Worker Registration:\nName: ${wName}\nPhone: ${wPhone}\nWork: ${wService}`;
      window.open(
        `https://wa.me/917804873508?text=${encodeURIComponent(msg)}`,
        "_blank",
      );
      setWName("");
      setWPhone("");
      setWService("Plumber");
      setWSuccess(true);
      toast.success("Registration ho gayi! WhatsApp khul raha hai...");
      setTimeout(() => setWSuccess(false), 5000);
    } catch {
      toast.error("Kuch gadbad ho gayi, dobara try karein");
    }
  };

  const allServices = ["Plumber", "Electrician", "Mechanic", "Job", "Other"];
  const detailsId = `${uid}-details`;

  return (
    <div className="min-h-screen" style={{ background: "#f5f7fb" }}>
      <header
        className="text-white text-center py-10 px-5"
        style={{ background: "linear-gradient(135deg, #0a7cff, #005edb)" }}
      >
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          🚀 Aaj aapko kya chahiye?
        </h1>
        <p className="text-base md:text-lg opacity-90 mb-3">
          Ludhiana me plumber, electrician, mechanic – turant milega
        </p>
        <p className="font-bold text-sm md:text-base tracking-wide">
          100% Free • Verified Workers • Fast Response
        </p>
      </header>

      <main className="mx-auto px-5 py-6" style={{ maxWidth: 650 }}>
        {/* Card 1: Demand Form */}
        <Card>
          <h2 className="text-lg font-bold mb-4" style={{ color: "#0a7cff" }}>
            ⚡ Sirf 10 second me demand bheje
          </h2>
          {dSuccess && (
            <div
              className="mb-4 p-3 rounded-lg text-sm font-semibold"
              style={{ background: "#e6f0ff", color: "#005edb" }}
              data-ocid="demand.success_state"
            >
              ✅ Aapki demand submit ho gayi! Hum aapse jald sampark karenge.
            </div>
          )}
          <form onSubmit={handleDemandSubmit} data-ocid="demand.panel">
            <FieldInput
              id={`${uid}-d-name`}
              label="Aapka Naam"
              placeholder="Jaise: Ramesh Kumar"
              value={dName}
              onChange={(e) => setDName(e.target.value)}
              data-ocid="demand.input"
            />
            <FieldInput
              id={`${uid}-d-phone`}
              label="Mobile Number"
              placeholder="10 digit mobile number"
              type="tel"
              value={dPhone}
              onChange={(e) => setDPhone(e.target.value)}
            />
            <FieldInput
              id={`${uid}-d-city`}
              label="Shehar"
              value="Ludhiana"
              readOnly
            />
            <FieldSelect
              id={`${uid}-d-service`}
              label="Service"
              options={SERVICES_DEMAND}
              value={dService}
              onChange={setDService}
            />
            <div className="mb-4">
              <label
                htmlFor={detailsId}
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                Details
              </label>
              <textarea
                id={detailsId}
                className="w-full px-3 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                rows={3}
                placeholder="Aapko kya chahiye?"
                value={dDetails}
                onChange={(e) => setDDetails(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-md font-bold text-base text-white transition-all"
              style={{
                background: submitDemand.isPending ? "#005edb" : "#0a7cff",
              }}
              disabled={submitDemand.isPending}
              data-ocid="demand.submit_button"
            >
              {submitDemand.isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin h-4 w-4" /> Bhej raha hai...
                </span>
              ) : (
                "🚀 Demand Submit Kare"
              )}
            </button>
          </form>
        </Card>

        {/* Card 2: Live Demand Stats */}
        <Card>
          <h2 className="text-lg font-bold mb-3" style={{ color: "#0a7cff" }}>
            📊 Aaj ki Demand
          </h2>
          {countsLoading ? (
            <div
              className="flex gap-2 flex-wrap"
              data-ocid="demand.loading_state"
            >
              {allServices.map((s) => (
                <span
                  key={s}
                  className="animate-pulse rounded-full px-3 py-1 text-xs"
                  style={{ background: "#e6f0ff", color: "#0a7cff" }}
                >
                  Loading...
                </span>
              ))}
            </div>
          ) : (
            <div className="flex gap-2 flex-wrap">
              {allServices.map((service, idx) => {
                const entry = demandCounts?.find(([s]) => s === service);
                const count = entry ? Number(entry[1]) : 0;
                return (
                  <span
                    key={service}
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{ background: "#e6f0ff", color: "#0a7cff" }}
                    data-ocid={`demand.item.${idx + 1}`}
                  >
                    {count} {service.toLowerCase()}
                  </span>
                );
              })}
            </div>
          )}
        </Card>

        {/* Card 3: Worker Registration */}
        <Card>
          <h2 className="text-lg font-bold mb-1" style={{ color: "#0a7cff" }}>
            💼 Kaam chahiye? Register kare
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Roz customer leads paaye – free me shuru kare
          </p>
          {wSuccess && (
            <div
              className="mb-4 p-3 rounded-lg text-sm font-semibold"
              style={{ background: "#e6f0ff", color: "#005edb" }}
              data-ocid="worker.success_state"
            >
              ✅ Registration ho gayi! Hum aapse jald sampark karenge.
            </div>
          )}
          <form onSubmit={handleWorkerRegister} data-ocid="worker.panel">
            <FieldInput
              id={`${uid}-w-name`}
              label="Aapka Naam"
              placeholder="Jaise: Suresh Singh"
              value={wName}
              onChange={(e) => setWName(e.target.value)}
              data-ocid="worker.input"
            />
            <FieldInput
              id={`${uid}-w-phone`}
              label="Mobile Number"
              placeholder="10 digit mobile number"
              type="tel"
              value={wPhone}
              onChange={(e) => setWPhone(e.target.value)}
            />
            <FieldSelect
              id={`${uid}-w-service`}
              label="Aapka Kaam"
              options={SERVICES_WORKER}
              value={wService}
              onChange={setWService}
            />
            <FieldInput
              id={`${uid}-w-city`}
              label="Shehar"
              value="Ludhiana"
              readOnly
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-md font-bold text-base text-white transition-all"
              style={{
                background: registerWorker.isPending ? "#005edb" : "#0a7cff",
              }}
              disabled={registerWorker.isPending}
              data-ocid="worker.submit_button"
            >
              {registerWorker.isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin h-4 w-4" /> Register ho raha
                  hai...
                </span>
              ) : (
                "📝 Register Kare"
              )}
            </button>
          </form>
        </Card>

        {/* Card 4: WhatsApp Direct */}
        <Card>
          <h3 className="text-base font-bold mb-3 text-center text-gray-700">
            Ya direct WhatsApp par baat kare
          </h3>
          <a
            href="https://wa.me/917804873508"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-md font-bold text-base text-white transition-all hover:opacity-90"
            style={{ background: "#25D366" }}
            data-ocid="whatsapp.button"
          >
            📲 WhatsApp Kare
          </a>
        </Card>

        <div className="text-center mb-4">
          <Link
            to="/admin"
            className="text-xs text-gray-400 hover:text-primary transition-colors"
            data-ocid="admin.link"
          >
            Admin Panel
          </Link>
        </div>
      </main>

      <footer className="text-center text-sm text-gray-400 py-6">
        © 2026 AajKyaChahiye • Ludhiana
      </footer>
    </div>
  );
}
