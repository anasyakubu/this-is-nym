import { useEffect, useState } from "react";

type Scan = { key: number; name: string; group: string; time: string; sent: boolean };

const people = [
  ["Amina Sani", "Primary 4"],
  ["Musa Bello", "Primary 2"],
  ["Zainab Umar", "JSS 1"],
  ["Mrs Okafor", "Staff"],
  ["Ibrahim Garba", "Primary 6"],
  ["Halima Yusuf", "JSS 3"],
  ["David Eze", "Primary 5"],
  ["Mr Lawal", "Staff"],
];

const clock = (n: number) => {
  const minutes = 7 * 60 + 31 + n;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};
const scan = (n: number, sent: boolean): Scan => {
  const [name, group] = people[n % people.length];
  return { key: n, name, group, time: clock(n), sent };
};

/** Attnd's offline mode, small enough to play with. */
export default function OfflineDemo() {
  const [online, setOnline] = useState(true);
  const [log, setLog] = useState<Scan[]>([3, 2, 1, 0].map((n) => scan(n, true)));
  const waiting = log.filter((s) => !s.sent).length;
  const upcoming = people[(log[0].key + 1) % people.length];

  // Back online: the oldest saved scan goes first
  useEffect(() => {
    if (!online || !waiting) return;
    const id = window.setTimeout(
      () =>
        setLog((all) => {
          const oldest = all.map((s) => s.sent).lastIndexOf(false);
          return all.map((s, i) => (i === oldest ? { ...s, sent: true } : s));
        }),
      320,
    );
    return () => window.clearTimeout(id);
  }, [online, waiting, log]);

  const onScan = () => {
    setLog((all) => [scan(all[0].key + 1, false), ...all].slice(0, 40));
  };

  return (
    <div className="demo">
      <div className="demo-controls">
        <div className="demo-card" key={log[0].key} aria-hidden="true">
          <span className="demo-photo">
            {upcoming[0].split(" ").map((w) => w[0]).join("")}
          </span>
          <b>{upcoming[0]}</b>
          <span>{upcoming[1]}</span>
          <i />
        </div>
        <button type="button" className="button" onClick={onScan}>Scan the card</button>
        <label className="switch">
          <input
            type="checkbox"
            role="switch"
            checked={online}
            onChange={(e) => setOnline(e.target.checked)}
          />
          <i aria-hidden="true" />
          <span>{online ? "Network is on" : "Network is off"}</span>
        </label>
      </div>
      <div className="demo-log">
        <p role="status">
          {waiting === 0
            ? "Everything has been sent."
            : `${waiting} ${waiting === 1 ? "scan" : "scans"} ${online ? "being sent." : "saved on the device."}`}
        </p>
        <ol>
          {log.slice(0, 7).map((s) => (
            <li key={s.key} data-sent={s.sent}>
              <time>{s.time}</time>
              <b>{s.name}</b>
              <span>{s.group}</span>
              <em>{s.sent ? "Sent" : "Saved"}</em>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
