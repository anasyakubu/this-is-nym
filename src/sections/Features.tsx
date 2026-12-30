import { useEffect, useState } from "react";
import { FiBarChart2, FiCheck, FiCreditCard, FiUploadCloud, FiUser, FiWifi, FiWifiOff } from "react-icons/fi";

type Scan = { key: number; name: string; group: string; time: string; sent: boolean };
const people = [
  ["Amina Sani", "Primary 4"],
  ["Musa Bello", "Primary 2"],
  ["Zainab Umar", "JSS 1"],
  ["Mrs Okafor", "Staff"],
  ["Ibrahim Garba", "Primary 6"],
  ["David Eze", "Primary 5"],
];
const scan = (n: number, sent: boolean): Scan => {
  const [name, group] = people[n % people.length];
  const m = 451 + n;
  return { key: n, name, group, sent, time: `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}` };
};

/** Attnd's offline mode, small enough to play with. */
function OfflineDemo() {
  const [online, setOnline] = useState(true);
  const [log, setLog] = useState<Scan[]>([scan(1, true), scan(0, true)]);
  const waiting = log.filter((s) => !s.sent).length;

  // Back online: the oldest saved scan goes first
  useEffect(() => {
    if (!online || !waiting) return;
    const id = window.setTimeout(
      () =>
        setLog((all) => {
          const oldest = all.map((s) => s.sent).lastIndexOf(false);
          return all.map((s, i) => (i === oldest ? { ...s, sent: true } : s));
        }),
      350,
    );
    return () => window.clearTimeout(id);
  }, [online, waiting, log]);

  return (
    <div className="offline">
      <div className="offline-bar">
        <button
          type="button"
          className="btn"
          onClick={() => setLog((all) => [scan(all[0].key + 1, false), ...all].slice(0, 30))}
        >
          <FiCreditCard aria-hidden="true" /> Scan an ID
        </button>
        <label className="switch">
          <input type="checkbox" role="switch" checked={online} onChange={(e) => setOnline(e.target.checked)} />
          <i aria-hidden="true" />
          {online ? <FiWifi aria-hidden="true" /> : <FiWifiOff aria-hidden="true" />} Network {online ? "on" : "off"}
        </label>
      </div>
      <ol>
        {log.slice(0, 3).map((s) => (
          <li key={s.key}>
            <b>{s.name}</b>
            <span>{s.group}, {s.time}</span>
            <em data-sent={s.sent}>{s.sent ? <FiCheck aria-hidden="true" /> : <FiUploadCloud aria-hidden="true" />}{s.sent ? "Sent" : "Saved"}</em>
          </li>
        ))}
      </ol>
      <p role="status" className="sr-only">
        {waiting ? `${waiting} saved on the device` : "All scans sent"}
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <section className="features wrap">
      <div className="centre">
        <h2>See how one of ours works</h2>
        <p>Attnd is the attendance kiosk we made for schools. It's on the App Store and Google Play.</p>
      </div>
      <div className="feature-pair">
        <article>
          <div className="diagram" aria-hidden="true">
            <svg viewBox="0 0 480 280" preserveAspectRatio="none">
              <path d="M240 50V140M240 140H70M240 140H410M240 140V230" />
              <path className="pulse" d="M240 50V140M240 140H70M240 140H410M240 140V230" />
            </svg>
            <span className="node node-top"><FiUser /> Student scans an ID</span>
            <span className="node node-mid"><FiCreditCard /> Attnd kiosk</span>
            <span className="node node-left"><FiUploadCloud /></span>
            <span className="node node-right"><FiBarChart2 /></span>
            <span className="node node-low"><FiCheck /> School sees it in MyGradeCard</span>
          </div>
          <h3>One scan, and the school knows</h3>
          <p>Students and staff check in and out with an ID. The record goes straight to MyGradeCard.</p>
        </article>
        <article>
          <OfflineDemo />
          <h3>It keeps working when the network doesn't</h3>
          <p>Try it: turn the network off, scan a few IDs, then turn it back on. The names are made up.</p>
        </article>
      </div>
    </section>
  );
}
