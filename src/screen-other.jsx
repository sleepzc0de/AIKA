// Knowledge contribution, Learning, Analytics — combined
const ScreenKnowledge = () => {
  const items = [
    { title: "Penanganan BMN saat relokasi kantor", contributor: "Sari W.", unit: "Kanwil DJP Jatim I", status: "Approved", time: "2 hari", votes: 42 },
    { title: "Tips stock opname efisien dengan QR", contributor: "Rian K.", unit: "DJBC Tanjung Priok", status: "In Review", time: "5 jam", votes: 18 },
    { title: "Common mistakes saat usulan hibah", contributor: "Dewi A.", unit: "Setjen Kemenkeu", status: "Approved", time: "1 minggu", votes: 67 },
    { title: "Checklist dokumen pemindahtanganan tanah", contributor: "Bayu R.", unit: "KPP Pratama Sleman", status: "Draft", time: "1 jam", votes: 0 },
  ];
  return (
    <div className="fade-in">
      <SectionTitle eyebrow="Kontribusi" title="Knowledge dari Praktisi" sub="Bagikan pengalaman, studi kasus, dan best practice. Dikurasi oleh tim reviewer." action={<Button kind="primary" icon="plus">Kontribusi baru</Button>} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, marginBottom: 20 }}>
        <Stat label="Total kontribusi" value="247" delta="+9 minggu ini" icon="bookmark" />
        <Stat label="Kontributor aktif" value="84" delta="+12" icon="users" />
        <Stat label="Menunggu review" value="6" icon="clock" />
        <Stat label="Approval rate" value="78%" delta="+4 pts" icon="check" />
      </div>

      <Card padded={false}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Antrian Review & Kontribusi Terbaru</div>
          <Button kind="ghost" size="sm" icon="filter">Filter</Button>
        </div>
        {items.map((it, i) => (
          <div key={i} className="row-hover" style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto auto", gap: 14, padding: "14px 18px", borderTop: i ? "1px solid var(--line)" : "none", alignItems: "center" }}>
            <Avatar name={it.contributor} size={34} color={["#0b5fff", "#7c5cff", "#0a8a5c", "#b25e00"][i % 4]} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>{it.title}</div>
              <div style={{ fontSize: 11.5, color: "var(--ink-4)" }}>{it.contributor} · {it.unit} · {it.time} lalu</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--ink-3)" }}>
              <Icon name="thumbsUp" size={12} /> {it.votes}
            </div>
            <Pill tone={it.status === "Approved" ? "success" : it.status === "In Review" ? "warn" : "neutral"} size="xs">{it.status}</Pill>
            <Icon name="chevRight" size={16} style={{ color: "var(--ink-4)" }} />
          </div>
        ))}
      </Card>

      <div style={{ marginTop: 20 }}>
        <SectionTitle eyebrow="Leaderboard" title="Kontributor Aktif" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 10 }}>
          {[
            { name: "Dewi Anggraini", unit: "Setjen Kemenkeu", n: 32, badge: "Gold" },
            { name: "Sari Wulandari", unit: "DJP Jatim I", n: 24, badge: "Silver" },
            { name: "Rian Kusuma", unit: "DJBC Tj. Priok", n: 18, badge: "Bronze" },
          ].map((p, i) => (
            <Card key={i} className="card-hover" style={{ display: "flex", gap: 12, alignItems: "center", padding: 14 }}>
              <Avatar name={p.name} size={42} color={["#b25e00", "#5b6577", "#a06a3a"][i]} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{p.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-4)" }}>{p.unit}</div>
                <div style={{ fontSize: 12, color: "var(--brand)", fontWeight: 600, marginTop: 2 }}>{p.n} kontribusi</div>
              </div>
              <div style={{ display: "grid", placeItems: "center", color: ["#d49a3c", "#8a93a4", "#a06a3a"][i] }}>
                <Icon name="award" size={28} />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

const ScreenLearning = () => {
  const paths = [
    { title: "BMN Fundamentals", desc: "Pengantar pengelolaan Barang Milik Negara", level: "Pemula", modules: 8, hours: 6, progress: 0.35, color: "var(--brand)" },
    { title: "Penghapusan BMN", desc: "End-to-end proses penghapusan termasuk force majeure", level: "Menengah", modules: 5, hours: 4, progress: 0, color: "#0a8a5c" },
    { title: "Pemindahtanganan & Hibah", desc: "Lelang, hibah, tukar menukar, penyertaan modal", level: "Menengah", modules: 6, hours: 5, progress: 0, color: "#b25e00" },
    { title: "Audit BMN", desc: "Persiapan audit BPK dan Itjen", level: "Lanjutan", modules: 4, hours: 3, progress: 0, color: "#7c5cff" },
  ];
  return (
    <div className="fade-in">
      <SectionTitle eyebrow="Pembelajaran" title="Learning Path BMN" sub="Modul terstruktur untuk pegawai baru, mutasi, atau yang ingin mendalami topik tertentu." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
        {paths.map((p, i) => (
          <Card key={i} className="card-hover" style={{ padding: 0 }} padded={false}>
            <div style={{ height: 100, background: `linear-gradient(135deg, ${p.color} 0%, color-mix(in oklab, ${p.color} 50%, #7c5cff) 100%)`, position: "relative", borderRadius: "var(--radius-lg) var(--radius-lg) 0 0", padding: 16, display: "flex", alignItems: "flex-end" }}>
              <Pill tone="neutral" size="xs">{p.level}</Pill>
              <div style={{ position: "absolute", top: 12, right: 12, color: "white", opacity: 0.4 }}>
                <Icon name="grad" size={48} />
              </div>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>{p.title}</div>
              <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 4, lineHeight: 1.5 }}>{p.desc}</div>
              <div style={{ display: "flex", gap: 12, marginTop: 12, fontSize: 11.5, color: "var(--ink-4)" }}>
                <span><Icon name="layers" size={11} style={{ verticalAlign: "text-bottom" }} /> {p.modules} modul</span>
                <span><Icon name="clock" size={11} style={{ verticalAlign: "text-bottom" }} /> {p.hours} jam</span>
              </div>
              {p.progress > 0 ? (
                <>
                  <div style={{ height: 4, background: "var(--bg-sunken)", borderRadius: 2, marginTop: 12 }}>
                    <div style={{ height: "100%", width: (p.progress * 100) + "%", background: p.color, borderRadius: 2 }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11.5 }}>
                    <span style={{ color: "var(--ink-3)" }}>{Math.round(p.progress * 100)}% selesai</span>
                    <button style={{ color: "var(--brand)", fontWeight: 600 }}>Lanjutkan →</button>
                  </div>
                </>
              ) : (
                <Button kind="default" size="sm" icon="play" style={{ marginTop: 12, width: "100%", justifyContent: "center" }}>Mulai</Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const ScreenAnalytics = () => (
  <div className="fade-in">
    <SectionTitle eyebrow="Analitik" title="Dashboard Penggunaan & Kepatuhan" sub="Data real-time dari aktivitas AIKA dan template terstandar." />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, marginBottom: 20 }}>
      <Stat label="Pengguna aktif (30h)" value="3.842" delta="+18%" icon="users" />
      <Stat label="Query Broset (30h)" value="12.106" delta="+24%" icon="chat" />
      <Stat label="Akurasi (feedback)" value="91%" delta="+2 pts" icon="shield" />
      <Stat label="NPS" value="8.2" delta="+0.4" icon="star" />
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)", gap: 16, marginBottom: 16 }}>
      <Card>
        <SectionTitle title="Aktivitas 30 Hari Terakhir" />
        <FakeChart />
      </Card>
      <Card>
        <SectionTitle title="Kanal Akses" />
        <Donut />
      </Card>
    </div>
  </div>
);

const FakeChart = () => {
  const days = 30;
  const heights = Array.from({ length: days }, (_, i) => 30 + 50 * Math.sin(i / 4) + Math.random() * 30 + i * 1.2);
  const max = Math.max(...heights);
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 180 }}>
        {heights.map((h, i) => (
          <div key={i} style={{ flex: 1, height: (h / max * 100) + "%", background: `linear-gradient(180deg, var(--brand), color-mix(in oklab, var(--brand) 30%, transparent))`, borderRadius: "3px 3px 0 0", opacity: 0.4 + i / days * 0.6 }} />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "var(--ink-4)" }}>
        <span>5 Apr</span><span>15 Apr</span><span>25 Apr</span><span>5 Mei</span>
      </div>
    </div>
  );
};

const Donut = () => {
  const data = [
    { label: "Web", val: 62, color: "var(--brand)" },
    { label: "Mobile", val: 28, color: "#7c5cff" },
    { label: "API", val: 10, color: "#0a8a5c" },
  ];
  let cum = 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "12px 0" }}>
      <svg width="160" height="160" viewBox="0 0 42 42" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="21" cy="21" r="15.9" fill="none" stroke="var(--bg-sunken)" strokeWidth="6" />
        {data.map((d, i) => {
          const dash = `${d.val} ${100 - d.val}`;
          const off = -cum;
          cum += d.val;
          return <circle key={i} cx="21" cy="21" r="15.9" fill="none" stroke={d.color} strokeWidth="6" strokeDasharray={dash} strokeDashoffset={off} />;
        })}
      </svg>
      <div style={{ display: "grid", gap: 6, width: "100%" }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
            <span style={{ flex: 1 }}>{d.label}</span>
            <span style={{ fontWeight: 700 }}>{d.val}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

window.ScreenKnowledge = ScreenKnowledge;
window.ScreenLearning = ScreenLearning;
window.ScreenAnalytics = ScreenAnalytics;
