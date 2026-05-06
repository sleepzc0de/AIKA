// Dashboard — adapts to role
const ScreenDashboard = ({ role, setRoute }) => {
  const isMobile = useIsMobile();
  const r = window.AIKA_DATA.ROLES.find(x => x.id === role);

  const greetingByRole = {
    operator: { eyebrow: "Operator BMN · KPPN Wamena", title: "Selamat siang, Aul Ganteng.", sub: "Ada 1 kasus aktif yang membutuhkan tindak lanjut." },
    biro: { eyebrow: "Biro BMN & Pengadaan", title: "Ringkasan Pengelolaan BMN Kemenkeu", sub: "12 dari 14 unit Eselon I sudah submit Laporan Semester I." },
    pimpinan: { eyebrow: "Dashboard Pimpinan", title: "Selamat siang, Bapak.", sub: "3 hal memerlukan perhatian Anda hari ini." },
  };
  const g = greetingByRole[role];

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, color-mix(in oklab, var(--brand) 8%, var(--bg-elev)) 0%, var(--bg-elev) 60%)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-xl)",
        padding: isMobile ? 20 : 28, marginBottom: 22,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none",
          background: "radial-gradient(600px 200px at 90% 0%, color-mix(in oklab, var(--brand) 25%, transparent), transparent 60%)" }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brand)", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8 }}>{g.eyebrow}</div>
          <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: isMobile ? 26 : 34, fontWeight: 700, letterSpacing: "-0.025em", lineHeight: 1.15 }}>{g.title}</h1>
          <div style={{ marginTop: 8, color: "var(--ink-3)", fontSize: 14.5, maxWidth: 580 }}>{g.sub}</div>

          {/* Ask Broset CTA */}
          <div style={{ marginTop: 22, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <button onClick={() => setRoute("broset")} style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "var(--bg-elev)", border: "1px solid var(--line)",
              padding: "11px 14px 11px 16px", borderRadius: "var(--radius-lg)",
              minWidth: 320, maxWidth: "100%",
              boxShadow: "var(--shadow-sm)",
              textAlign: "left",
            }}>
              <Icon name="sparkle2" size={16} style={{ color: "var(--brand)" }} />
              <span style={{ color: "var(--ink-3)", fontSize: 14, flex: 1 }}>Tanyakan apa saja tentang BMN…</span>
              <span style={{ background: "var(--brand)", color: "white", padding: "5px 11px", borderRadius: 8, fontSize: 12, fontWeight: 600 }}>Tanya Broset</span>
            </button>
          </div>
        </div>
      </div>

      {role === "operator" && <OperatorDash setRoute={setRoute} />}
      {role === "biro" && <BiroDash setRoute={setRoute} />}
      {role === "pimpinan" && <PimpinanDash setRoute={setRoute} />}
    </div>
  );
};

const OperatorDash = ({ setRoute }) => (
  <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr)", gap: 22 }}>
    <div>
      <SectionTitle eyebrow="Kasus aktif" title="Penghapusan kendaraan dinas" sub="Lihat seluruh tahapan dan dokumen" />
      <ActiveCaseCard />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 14 }}>
      <Stat label="Aset di unit" value="412" delta="+3 bulan ini" icon="layers" />
      <Stat label="Pertanyaan ke Broset" value="28" delta="+12% minggu ini" icon="chat" />
      <Stat label="Dokumen ditarik" value="14" delta="+5 bulan ini" icon="download" />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
      <ShortcutCard icon="book" tone="brand" title="Repository Regulasi" sub="142 PMK · 28 SE · 96 SOP" onClick={() => setRoute("repository")} />
      <ShortcutCard icon="doc" tone="success" title="Template Dokumen" sub="48 format standar" onClick={() => setRoute("documents")} />
      <ShortcutCard icon="grad" tone="warn" title="Learning Path BMN" sub="Modul 3 dari 8 selesai" onClick={() => setRoute("learning")} />
    </div>

    <RecentActivity />
  </div>
);

const BiroDash = ({ setRoute }) => (
  <div style={{ display: "grid", gap: 22 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
      <Stat label="Pengguna aktif (30 hari)" value="3.842" delta="+18%" icon="users" />
      <Stat label="Pertanyaan terjawab" value="12.106" delta="+24%" icon="chat" />
      <Stat label="Dokumen distandarkan" value="48 / 52" delta="92%" icon="doc" />
      <Stat label="Studi kasus terkurasi" value="183" delta="+9 minggu ini" icon="bookmark" />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: isWide() ? "minmax(0,2fr) minmax(0,1fr)" : "1fr", gap: 16 }}>
      <Card padded={false}>
        <div style={{ padding: "16px 18px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700 }}>Status Pelaporan Semester I — Eselon I</div>
            <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 2 }}>Real-time dari template terstandar</div>
          </div>
          <Pill tone="brand" icon="flame">12/14 submit</Pill>
        </div>
        <ReportingTable />
      </Card>

      <Card padded={false}>
        <div style={{ padding: "16px 18px" }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700 }}>Topik Pertanyaan Terbanyak</div>
          <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 2 }}>Sumber: Broset · 30 hari</div>
        </div>
        <TopicsList />
      </Card>
    </div>

    <RecentActivity />
  </div>
);

const PimpinanDash = ({ setRoute }) => (
  <div style={{ display: "grid", gap: 22 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
      <Stat label="Compliance score" value="94%" delta="+3 pts" icon="shield" />
      <Stat label="Reduksi waktu konsultasi" value="−58%" delta="vs baseline" icon="clock" />
      <Stat label="Kasus selesai" value="246" delta="+22 bulan ini" icon="check" />
      <Stat label="NPS pengguna" value="8.2" delta="+0.4" icon="star" />
    </div>

    <Card>
      <SectionTitle eyebrow="Perlu perhatian" title="3 hal yang menunggu keputusan Bapak" />
      <div style={{ display: "grid", gap: 10 }}>
        {[
          { icon: "flag", tone: "danger", title: "DJBC belum submit Laporan Semester I", sub: "Deadline 7 hari lagi · eskalasi diperlukan" },
          { icon: "info", tone: "warn", title: "PMK baru tentang penghapusan", sub: "Berdampak pada 4 SOP existing — perlu review" },
          { icon: "users", tone: "brand", title: "Usulan SK Knowledge Governance Council", sub: "Disiapkan oleh Biro · menunggu paraf" },
        ].map((it, i) => (
          <div key={i} className="row-hover" style={{
            display: "flex", alignItems: "center", gap: 14,
            padding: "12px 14px", borderRadius: "var(--radius)",
            border: "1px solid var(--line)",
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: `var(--${it.tone}-tint)`, color: `var(--${it.tone})`,
              display: "grid", placeItems: "center",
            }}><Icon name={it.icon} size={17} /></div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{it.title}</div>
              <div style={{ fontSize: 12.5, color: "var(--ink-3)" }}>{it.sub}</div>
            </div>
            <Button kind="ghost" size="sm" iconRight="arrowRight">Tinjau</Button>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

const ActiveCaseCard = () => {
  const c = window.AIKA_DATA.DEMO_CASE;
  const steps = [
    { name: "BAP Internal", done: true },
    { name: "Dokumen pendukung", done: true },
    { name: "Surat permohonan", done: false, current: true },
    { name: "Persetujuan KPKNL", done: false },
    { name: "SK Penghapusan", done: false },
  ];
  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", marginBottom: 14, flexWrap: "wrap" }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 6, flexWrap: "wrap" }}>
            <Pill tone="warn">Aktif</Pill>
            <Pill tone="neutral">Force Majeure</Pill>
            <Pill tone="ai" icon="sparkle2">Dipandu AI</Pill>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, letterSpacing: "-0.015em" }}>{c.title}</div>
          <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 4 }}>{c.unit} · dibuka {c.date}</div>
        </div>
        <Button kind="primary" size="sm" iconRight="arrowRight">Lanjutkan</Button>
      </div>

      <div style={{
        background: "var(--bg-sunken)", borderRadius: "var(--radius)",
        padding: "12px 14px", marginBottom: 14,
        display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12,
      }}>
        {Object.entries({ Aset: c.asset.merk, NUP: c.asset.nup, Tahun: c.asset.thn, Nilai: c.asset.harga, Lokasi: c.asset.lokasi }).map(([k, v]) => (
          <div key={k}>
            <div style={{ fontSize: 10.5, color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: 0.4, fontWeight: 600 }}>{k}</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", gap: 4, alignItems: "stretch", overflowX: "auto", paddingBottom: 4 }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flex: 1, minWidth: 110 }}>
            <div style={{
              height: 4, borderRadius: 2,
              background: s.done ? "var(--success)" : s.current ? "var(--brand)" : "var(--line)",
            }} />
            <div style={{ marginTop: 8, fontSize: 11.5, color: s.current ? "var(--brand)" : s.done ? "var(--ink-2)" : "var(--ink-4)", fontWeight: s.current ? 700 : 500, display: "flex", alignItems: "center", gap: 5 }}>
              {s.done ? <Icon name="check" size={11} /> : <span style={{ width: 11, textAlign: "center" }}>{i + 1}</span>}
              {s.name}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

const ShortcutCard = ({ icon, tone, title, sub, onClick }) => (
  <div onClick={onClick} className="card-hover" style={{
    background: "var(--bg-elev)", border: "1px solid var(--line)",
    borderRadius: "var(--radius-lg)", padding: 16,
    display: "flex", alignItems: "center", gap: 14,
    cursor: "pointer", transition: "all .15s",
  }}>
    <div style={{
      width: 42, height: 42, borderRadius: 11,
      background: `var(--${tone}-tint)`, color: `var(--${tone})`,
      display: "grid", placeItems: "center",
    }}><Icon name={icon} size={20} /></div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontWeight: 600, fontSize: 14 }}>{title}</div>
      <div style={{ fontSize: 12, color: "var(--ink-3)" }}>{sub}</div>
    </div>
    <Icon name="chevRight" size={16} style={{ color: "var(--ink-4)" }} />
  </div>
);

const ReportingTable = () => {
  const rows = [
    { e1: "DJP", pct: 100, s: "Submit lengkap", tone: "success" },
    { e1: "DJBC", pct: 60, s: "3 satker pending", tone: "warn" },
    { e1: "DJA", pct: 100, s: "Submit lengkap", tone: "success" },
    { e1: "DJPb", pct: 100, s: "Submit lengkap", tone: "success" },
    { e1: "DJKN", pct: 100, s: "Submit lengkap", tone: "success" },
    { e1: "BKF", pct: 100, s: "Submit lengkap", tone: "success" },
    { e1: "Setjen", pct: 95, s: "1 satker pending", tone: "warn" },
    { e1: "Itjen", pct: 100, s: "Submit lengkap", tone: "success" },
    { e1: "BPPK", pct: 30, s: "Belum submit", tone: "danger" },
    { e1: "DJPK", pct: 100, s: "Submit lengkap", tone: "success" },
  ];
  return (
    <div style={{ padding: 6 }}>
      {rows.map(r => (
        <div key={r.e1} className="row-hover" style={{
          display: "grid", gridTemplateColumns: "70px 1fr 110px 80px",
          alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 6,
        }}>
          <div style={{ fontWeight: 700, fontSize: 13 }}>{r.e1}</div>
          <div style={{ height: 6, background: "var(--bg-sunken)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: r.pct + "%", background: r.tone === "success" ? "var(--success)" : r.tone === "warn" ? "var(--warn)" : "var(--danger)", borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--ink-3)" }}>{r.s}</div>
          <div style={{ fontSize: 12, fontWeight: 700, textAlign: "right", fontFamily: "var(--font-mono)" }}>{r.pct}%</div>
        </div>
      ))}
    </div>
  );
};

const TopicsList = () => {
  const topics = [
    { t: "Penghapusan force majeure", n: 482, pct: 100 },
    { t: "Pemindahtanganan tanah", n: 318, pct: 66 },
    { t: "Hibah ke Pemda", n: 264, pct: 55 },
    { t: "Pemanfaatan / sewa", n: 198, pct: 41 },
    { t: "Stock opname tahunan", n: 142, pct: 30 },
    { t: "Penilaian aset", n: 96, pct: 20 },
  ];
  return (
    <div style={{ padding: "0 18px 16px" }}>
      {topics.map((t, i) => (
        <div key={i} style={{ padding: "10px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{t.t}</span>
            <span style={{ fontSize: 12, color: "var(--ink-3)", fontVariantNumeric: "tabular-nums" }}>{t.n}</span>
          </div>
          <div style={{ height: 4, background: "var(--bg-sunken)", borderRadius: 2 }}>
            <div style={{ height: "100%", width: t.pct + "%", background: "linear-gradient(90deg, var(--brand), #7c5cff)", borderRadius: 2 }} />
          </div>
        </div>
      ))}
    </div>
  );
};

const RecentActivity = () => {
  const items = [
    { icon: "chat", tone: "brand", title: "Broset menjawab pertanyaan tentang penghapusan ATK", time: "2 menit lalu", who: "Anda" },
    { icon: "doc", tone: "success", title: "Template FRM-PHP-01 v3.2 diunduh", time: "12 menit lalu", who: "Anda" },
    { icon: "bookmark", tone: "warn", title: "Studi kasus baru disetujui: Hibah komputer Pemkab Sleman", time: "1 jam lalu", who: "Reviewer" },
    { icon: "users", tone: "brand", title: "Bayu R. mengkontribusikan 1 case study", time: "3 jam lalu", who: "Sistem" },
  ];
  return (
    <Card>
      <SectionTitle eyebrow="Aktivitas" title="Terbaru" />
      <div style={{ display: "grid", gap: 4 }}>
        {items.map((it, i) => (
          <div key={i} className="row-hover" style={{ display: "flex", gap: 12, padding: "10px 8px", borderRadius: 8, alignItems: "center" }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: `var(--${it.tone}-tint)`, color: `var(--${it.tone})`, display: "grid", placeItems: "center" }}>
              <Icon name={it.icon} size={14} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{it.title}</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-4)" }}>{it.who} · {it.time}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

const isWide = () => window.innerWidth > 1100;

window.ScreenDashboard = ScreenDashboard;
