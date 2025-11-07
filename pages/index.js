import { useMemo, useState } from "react";

const baseTemplates = {
  neutral: [
    "{name} ? thjesht?si q? flet shum?",
    "{name} ? frym?zim n? ?do hap",
    "{name} ? pasion n? ?do detaj",
    "{name} ? krijimtari pa kufij",
    "{name} ? rrug?tim drejt p?rsosm?ris?",
    "{name} ? historia ime, stili im",
    "{name} ? koherenc?, cil?si, vizion",
    "{name} ? energji q? p?rcillet",
    "{name} ? pun? me zem?r",
    "{name} ? gjithmon? nj? hap p?rpara"
  ],
  professional: [
    "{name} ? standard i lart?, rezultat i qart?",
    "{name} ? besueshm?ri, sakt?si, vler?",
    "{name} ? zgjidhje q? b?jn? diferenc?",
    "{name} ? ide t? strukturuara, ndikim real",
    "{name} ? ekspertiz? q? vihet re",
    "{name} ? performanc? pa kompromis",
    "{name} ? strategji me rezultate",
    "{name} ? fokus te cil?sia",
    "{name} ? rritje e q?ndrueshme",
    "{name} ? plan, ekzekutim, sukses"
  ],
  poetic: [
    "{name} ? drit? n? ?do fjal?",
    "{name} ? tinguj q? flasin zemr?s",
    "{name} ? ngjyra q? gdhendin kujtime",
    "{name} ? fryma e nj? ?ndrre",
    "{name} ? hapa mbi horizont",
    "{name} ? fjal? q? kthehen n? fluturime",
    "{name} ? mes drit?s dhe hijes",
    "{name} ? heshtje q? tregon gjith?ka",
    "{name} ? yje n? mendimet tona",
    "{name} ? fjala q? mbetet"
  ],
  playful: [
    "{name} ? buz?qesh dhe vazhdo",
    "{name} ? gjith?ka b?het me g?zim",
    "{name} ? pak shaka, shum? zem?r",
    "{name} ? ide me shk?lqim",
    "{name} ? rit?m q? t? mbetet",
    "{name} ? ndize dit?n!",
    "{name} ? m? shum? ngjyra, m? shum? jet?",
    "{name} ? hap pas hapi, me g?zim",
    "{name} ? e thjesht?, e bukur, e imja",
    "{name} ? gati p?r aventura"
  ]
};

const tones = [
  { key: "neutral", label: "Neutral" },
  { key: "professional", label: "Profesionale" },
  { key: "poetic", label: "Poetike" },
  { key: "playful", label: "Gazmore" }
];

function generate(name, toneKey) {
  const list = baseTemplates[toneKey] ?? baseTemplates.neutral;
  return list.map((t) => t.replaceAll("{name}", name.trim() || "ADIL HASA"));
}

export default function Home() {
  const [name, setName] = useState("ADIL HASA");
  const [tone, setTone] = useState("neutral");
  const suggestions = useMemo(() => generate(name, tone), [name, tone]);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("U kopjua n? kujtes?!");
    } catch {
      // fallback
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      alert("U kopjua n? kujtes?!");
    }
  };

  const downloadPNG = async (title, caption) => {
    const canvas = document.createElement("canvas");
    const width = 1600;
    const height = 900;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    // background
    const grd = ctx.createLinearGradient(0, 0, width, height);
    grd.addColorStop(0, "#0f172a");
    grd.addColorStop(1, "#0b0f1a");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, width, height);

    // title
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0,0,0,0.4)";
    ctx.shadowBlur = 20;
    ctx.font = "bold 96px system-ui, -apple-system, Segoe UI, Roboto";
    ctx.textAlign = "center";
    ctx.fillText(title, width / 2, height / 2 - 40);

    // caption
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 44px system-ui, -apple-system, Segoe UI, Roboto";
    ctx.fillText(caption, width / 2, height / 2 + 40);

    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "_").toLowerCase()}_mbishkrim.png`;
    a.click();
  };

  return (
    <div className="container">
      <main className="card">
        <div className="header">
          <h1 className="title">Krijo mbishkrim p?r emrin t?nd</h1>
          <p className="subtitle">Shkruaj emrin dhe zgjidh tonin. Zgjidh, kopjo ose shkarko si figur?.</p>
        </div>

        <div className="controls">
          <input
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Shkruaj emrin, p.sh. ADIL HASA"
            aria-label="Emri"
          />
          <select
            className="select"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            aria-label="Toni"
          >
            {tones.map((t) => (
              <option key={t.key} value={t.key}>{t.label}</option>
            ))}
          </select>
          <button className="button" onClick={() => { /* suggestions regenerate via state */ }}>
            Gjenero
          </button>
        </div>

        <div className="grid">
          {suggestions.map((s, i) => (
            <div className="item" key={i}>
              <div className="caption">{s}</div>
              <div className="itemBtns">
                <button className="smallBtn" onClick={() => handleCopy(s)}>Kopjo</button>
                <button className="smallBtn" onClick={() => downloadPNG(name.trim() || "ADIL HASA", s)}>Shkarko</button>
              </div>
            </div>
          ))}
        </div>

        <div className="footer">
          <span className="badge">Mbishkrime n? shqip</span>
          <span>? {new Date().getFullYear()} {name.trim() || "ADIL HASA"}</span>
        </div>
      </main>
    </div>
  );
}
