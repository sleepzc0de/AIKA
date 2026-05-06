// Documents — templates + AI drafter
const ScreenDocuments = () => {
  const [view, setView] = useState("templates"); // templates | drafter
  const [selected, setSelected] = useState(null);
  const [drafterStep, setDrafterStep] = useState(0);

  return (
    <div className="fade-in">
      <SectionTitle eyebrow="Dokumen" title="Format Standar BMN" sub="48 template terstandar yang wajib digunakan satker dan eselon I dalam pelaporan ke Biro." action={
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => setView("templates")} style={{ padding: "7px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: view === "templates" ? "var(--brand)" : "var(--bg-elev)", color: view === "templates" ? "white" : "var(--ink-2)", border: "1px solid " + (view === "templates" ? "var(--brand)" : "var(--line)") }}>
            <Icon name="grid" size={14} style={{ verticalAlign: "text-bottom", marginRight: 5 }} />Template
          </button>
          <button onClick={() => setView("drafter")} style={{ padding: "7px 12px", borderRadius: 8, fontSize: 13, fontWeight: 600, background: view === "drafter" ? "var(--brand)" : "var(--bg-elev)", color: view === "drafter" ? "white" : "var(--ink-2)", border: "1px solid " + (view === "drafter" ? "var(--brand)" : "var(--line)") }}>
            <Icon name="sparkle2" size={14} style={{ verticalAlign: "text-bottom", marginRight: 5 }} />Drafter AI
          </button>
        </div>
      } />

      {view === "templates" ? <TemplatesView setSelected={setSelected} selected={selected} /> : <DrafterView step={drafterStep} setStep={setDrafterStep} />}
    </div>
  );
};

const TemplatesView = ({ selected, setSelected }) => {
  const cats = ["Semua", "Penghapusan", "Pemindahtanganan", "Pemanfaatan", "Pelaporan", "Penatausahaan"];
  const [cat, setCat] = useState("Semua");
  const items = window.AIKA_DATA.TEMPLATES.filter(t => cat === "Semua" || t.category === cat);

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "minmax(0,1fr) 380px" : "1fr", gap: 16 }}>
      <div>
        <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 4 }}>
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} style={{
              padding: "6px 12px", borderRadius: 999, fontSize: 12.5, fontWeight: 600,
              background: cat === c ? "var(--ink)" : "var(--bg-elev)",
              color: cat === c ? "var(--bg)" : "var(--ink-2)",
              border: "1px solid " + (cat === c ? "var(--ink)" : "var(--line)"),
              whiteSpace: "nowrap",
            }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12 }}>
          {items.map(t => (
            <Card key={t.id} onClick={() => setSelected(t)} className="card-hover" style={{ padding: 16, border: selected?.id === t.id ? "1.5px solid var(--brand)" : "1px solid var(--line)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div style={{ width: 38, height: 46, borderRadius: 5, background: "var(--bg-sunken)", border: "1px solid var(--line-2)", display: "grid", placeItems: "center", position: "relative" }}>
                  <Icon name="doc" size={18} style={{ color: "var(--ink-3)" }} />
                  <div style={{ position: "absolute", bottom: -4, left: -4, fontFamily: "var(--font-mono)", fontSize: 8, fontWeight: 700, padding: "2px 4px", background: "var(--brand)", color: "white", borderRadius: 3 }}>DOC</div>
                </div>
                <Pill tone="neutral" size="xs">{t.version}</Pill>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-4)", fontWeight: 600 }}>{t.code}</div>
              <div style={{ fontWeight: 600, fontSize: 13.5, marginTop: 2, lineHeight: 1.3 }}>{t.title}</div>
              <div style={{ display: "flex", gap: 12, marginTop: 12, fontSize: 11, color: "var(--ink-4)" }}>
                <span><Icon name="download" size={11} style={{ verticalAlign: "text-bottom" }} /> {t.downloads.toLocaleString("id-ID")}</span>
                <span><Icon name="list" size={11} style={{ verticalAlign: "text-bottom" }} /> {t.fields} field</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selected && (
        <Card style={{ padding: 0, position: "sticky", top: 80, alignSelf: "flex-start" }} padded={false}>
          <div style={{ padding: "16px 18px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-4)" }}>{selected.code}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginTop: 2 }}>{selected.title}</div>
            </div>
            <button onClick={() => setSelected(null)} className="icon-btn" style={{ padding: 6, borderRadius: 6, color: "var(--ink-3)" }}><Icon name="close" size={16} /></button>
          </div>

          {/* Mock document preview */}
          <div style={{ padding: 16 }}>
            <div style={{ background: "white", border: "1px solid var(--line-2)", borderRadius: 4, padding: 18, fontSize: 10, lineHeight: 1.55, color: "#222", aspectRatio: "210/297", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ textAlign: "center", borderBottom: "2px solid #222", paddingBottom: 8, marginBottom: 10 }}>
                <div style={{ fontWeight: 700, fontSize: 9 }}>KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</div>
                <div style={{ fontSize: 8, color: "#444" }}>{selected.title.toUpperCase()}</div>
              </div>
              <div style={{ display: "grid", gap: 4 }}>
                {["Nomor", "Sifat", "Lampiran", "Hal"].map(k => (
                  <div key={k} style={{ display: "grid", gridTemplateColumns: "55px 8px 1fr", gap: 4 }}>
                    <span>{k}</span><span>:</span><span style={{ borderBottom: "1px dotted #ccc" }}>...........................</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 12 }}>Yth. Kepala KPKNL ........................<br />di tempat</div>
              <div style={{ marginTop: 8, textIndent: 14 }}>Sehubungan dengan adanya Barang Milik Negara berupa ........................ yang berdasarkan hasil pemeriksaan ........................</div>
              <div style={{ marginTop: 8, height: 8, background: "repeating-linear-gradient(90deg, #eee 0 60%, transparent 60% 100%)", backgroundSize: "100px 8px" }} />
              <div style={{ marginTop: 4, height: 8, background: "repeating-linear-gradient(90deg, #eee 0 80%, transparent 80% 100%)", backgroundSize: "100px 8px" }} />
              <div style={{ marginTop: 4, height: 8, background: "repeating-linear-gradient(90deg, #eee 0 70%, transparent 70% 100%)", backgroundSize: "100px 8px" }} />
              <div style={{ marginTop: 24, textAlign: "right" }}>
                <div>Kepala Kantor,</div>
                <div style={{ height: 30 }} />
                <div style={{ borderBottom: "1px solid #222", width: 100, marginLeft: "auto" }} />
                <div style={{ fontSize: 8, color: "#666" }}>NIP. ................</div>
              </div>
            </div>
          </div>

          <div style={{ padding: "12px 16px", borderTop: "1px solid var(--line)", display: "flex", gap: 6 }}>
            <Button kind="primary" icon="sparkle2" style={{ flex: 1 }}>Isi dengan AI</Button>
            <Button icon="download">Word</Button>
          </div>

          <div style={{ padding: "12px 18px", borderTop: "1px solid var(--line)", background: "var(--bg-sunken)" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-4)", letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 6 }}>Field standar (data masuk ke monitoring)</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {["Nomor surat", "Tanggal", "Unit", "NUP", "Merk/Tipe", "Nilai perolehan", "Sebab", "Lampiran"].map(f => (
                <span key={f} style={{ fontSize: 10.5, padding: "2px 7px", background: "var(--bg-elev)", border: "1px solid var(--line)", borderRadius: 4, color: "var(--ink-2)", fontWeight: 500 }}>{f}</span>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

const DrafterView = ({ step, setStep }) => {
  const c = window.AIKA_DATA.DEMO_CASE;
  const steps = ["Konteks kasus", "Pilih template", "Tinjau draft", "Ekspor"];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 320px", gap: 16, alignItems: "flex-start" }}>
      <Card padded={false}>
        {/* Stepper */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--line)", display: "flex", gap: 4, alignItems: "center" }}>
          {steps.map((s, i) => (
            <React.Fragment key={i}>
              <button onClick={() => setStep(i)} style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "5px 10px", borderRadius: 6,
                fontSize: 12.5, fontWeight: 600,
                color: i === step ? "var(--brand)" : i < step ? "var(--success)" : "var(--ink-4)",
                background: i === step ? "var(--brand-tint)" : "transparent",
              }}>
                <span style={{
                  width: 18, height: 18, borderRadius: "50%",
                  background: i < step ? "var(--success)" : i === step ? "var(--brand)" : "var(--line-2)",
                  color: "white", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700,
                }}>{i < step ? "✓" : i + 1}</span>
                {s}
              </button>
              {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: "var(--line)" }} />}
            </React.Fragment>
          ))}
        </div>

        <div style={{ padding: 20 }}>
          {step === 0 && <DrafterContext />}
          {step === 1 && <DrafterPickTemplate />}
          {step === 2 && <DrafterReview />}
          {step === 3 && <DrafterExport />}

          <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", paddingTop: 16, borderTop: "1px solid var(--line)" }}>
            <Button icon="chevRight" style={{ visibility: step === 0 ? "hidden" : "visible" }} onClick={() => setStep(Math.max(0, step - 1))}>
              <span style={{ transform: "rotate(180deg)", display: "inline-block" }}>→</span> Kembali
            </Button>
            <Button kind="primary" iconRight="arrowRight" onClick={() => setStep(Math.min(3, step + 1))}>
              {step === 3 ? "Selesai" : step === 2 ? "Ekspor" : "Lanjut"}
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "linear-gradient(135deg, var(--brand), #7c5cff)", display: "grid", placeItems: "center", color: "white" }}>
            <Icon name="sparkle2" size={14} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Asisten Drafting</div>
        </div>
        <div style={{ fontSize: 12.5, color: "var(--ink-3)", lineHeight: 1.55, marginBottom: 14 }}>
          Saya akan membantu menyusun dokumen yang sesuai template standar dan regulasi. Setiap field akan terisi otomatis dari konteks kasus, dan saya akan menandai field yang perlu Anda tinjau.
        </div>
        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-4)", letterSpacing: 0.4, textTransform: "uppercase", marginBottom: 8 }}>Konteks aktif</div>
          <div style={{ fontSize: 12.5, fontWeight: 600 }}>{c.title}</div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>{c.unit}</div>
        </div>
      </Card>
    </div>
  );
};

const DrafterContext = () => {
  const c = window.AIKA_DATA.DEMO_CASE;
  return (
    <div>
      <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, letterSpacing: "-0.015em" }}>Ceritakan kasus yang Anda hadapi</h3>
      <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 4 }}>AIKA akan mengekstrak informasi penting dan menyarankan template yang sesuai.</p>
      <textarea readOnly value={`Mobil dinas ${c.asset.merk} (NUP ${c.asset.nup}) di ${c.asset.lokasi} hilang/hanyut akibat ${c.cause} pada ${c.date}. Nilai perolehan ${c.asset.harga}. Sudah ada BAP internal dan laporan polisi.`}
        style={{
          width: "100%", minHeight: 110, padding: 14,
          border: "1px solid var(--line)", borderRadius: "var(--radius)",
          background: "var(--bg-sunken)", fontSize: 13.5, lineHeight: 1.6, marginTop: 14,
          fontFamily: "inherit",
        }} />
      <div style={{ marginTop: 14, padding: 14, background: "var(--brand-tint)", borderRadius: "var(--radius)", border: "1px solid color-mix(in oklab, var(--brand) 20%, transparent)" }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
          <Icon name="sparkle2" size={15} style={{ color: "var(--brand)" }} />
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--brand-ink)" }}>AIKA mendeteksi</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 8, fontSize: 12.5 }}>
          {[["Jenis", "Penghapusan"], ["Sebab", "Force majeure"], ["Aset", "Kendaraan dinas"], ["Persetujuan", "KPKNL"]].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: 10.5, color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: 0.4, fontWeight: 600 }}>{k}</div>
              <div style={{ fontWeight: 600, color: "var(--brand-ink)" }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DrafterPickTemplate = () => (
  <div>
    <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, letterSpacing: "-0.015em" }}>Template yang disarankan</h3>
    <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 4 }}>Berdasarkan kasus, AIKA merekomendasikan kombinasi template berikut.</p>
    <div style={{ marginTop: 14, display: "grid", gap: 8 }}>
      {[
        { code: "FRM-PHP-01", title: "Surat Permohonan Persetujuan Penghapusan BMN", on: true, prio: "Utama" },
        { code: "FRM-BAP-02", title: "Berita Acara Pemeriksaan BMN Force Majeure", on: true, prio: "Lampiran" },
        { code: "FRM-LAP-03", title: "Daftar BMN yang Diusulkan Dihapus", on: false, prio: "Lampiran" },
      ].map(t => (
        <div key={t.code} style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "12px 14px", border: "1px solid " + (t.on ? "var(--brand)" : "var(--line)"),
          background: t.on ? "var(--brand-tint)" : "var(--bg-elev)",
          borderRadius: "var(--radius)",
        }}>
          <div style={{
            width: 20, height: 20, borderRadius: 4,
            background: t.on ? "var(--brand)" : "var(--bg-elev)",
            border: "1px solid " + (t.on ? "var(--brand)" : "var(--line-2)"),
            display: "grid", placeItems: "center", color: "white",
          }}>{t.on && <Icon name="check" size={12} />}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-4)", fontWeight: 600 }}>{t.code}</div>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{t.title}</div>
          </div>
          <Pill tone={t.prio === "Utama" ? "brand" : "neutral"} size="xs">{t.prio}</Pill>
        </div>
      ))}
    </div>
  </div>
);

const DrafterReview = () => (
  <div>
    <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700, letterSpacing: "-0.015em" }}>Tinjau draft</h3>
    <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 4 }}>Field <span style={{ background: "var(--warn-tint)", color: "var(--warn)", padding: "1px 6px", borderRadius: 3, fontWeight: 600 }}>kuning</span> perlu Anda verifikasi.</p>
    <div style={{ marginTop: 14, padding: 22, background: "white", border: "1px solid var(--line-2)", borderRadius: "var(--radius)", fontSize: 12.5, lineHeight: 1.65, color: "#1a1a1a", fontFamily: "Inter, sans-serif" }}>
      <div style={{ textAlign: "center", marginBottom: 16, paddingBottom: 10, borderBottom: "2px solid #1a1a1a" }}>
        <div style={{ fontWeight: 700, fontSize: 13 }}>KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</div>
        <div style={{ fontSize: 11, color: "#444", marginTop: 2 }}>DIREKTORAT JENDERAL PERBENDAHARAAN</div>
        <div style={{ fontSize: 11, color: "#444" }}>KPPN WAMENA</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "70px 1fr", rowGap: 4, marginBottom: 14 }}>
        <span>Nomor</span><span>: <Hi>S-2026/04/KPPN.WMN/2026</Hi></span>
        <span>Sifat</span><span>: Segera</span>
        <span>Lampiran</span><span>: 4 (empat) berkas</span>
        <span>Hal</span><span>: <strong>Permohonan Persetujuan Penghapusan BMN akibat Sebab Kahar</strong></span>
      </div>
      <div style={{ marginBottom: 12 }}>Yth. Kepala KPKNL Jayapura<br />di Jayapura</div>
      <div>
        Sehubungan dengan kejadian banjir bandang Sungai Baliem pada tanggal <Hi>12 April 2026</Hi> yang mengakibatkan hilangnya kendaraan dinas berupa <Hi>Toyota Innova Reborn 2.0 G Tahun 2019 (B 1234 ABC, NUP 0007)</Hi> dengan nilai perolehan <Hi>Rp 348.500.000</Hi>, dengan ini kami mengajukan permohonan persetujuan penghapusan BMN sesuai ketentuan Pasal 14 huruf e PMK 83/PMK.06/2021 tentang Tata Cara Penghapusan BMN.
      </div>
      <div style={{ marginTop: 10 }}>Sebagai bahan pertimbangan, terlampir kami sampaikan: (1) Berita Acara Pemeriksaan Internal; (2) Surat Keterangan BPBD Kabupaten Jayawijaya; <Warn>(3) Laporan Polisi Polres Jayawijaya</Warn>; dan (4) Dokumentasi visual.</div>
      <div style={{ marginTop: 12 }}>Demikian permohonan ini kami sampaikan, atas perhatian Saudara kami ucapkan terima kasih.</div>
      <div style={{ marginTop: 18, textAlign: "right" }}>
        <div>Kepala Kantor,</div>
        <div style={{ height: 32 }} />
        <Hi>Drs. Suryanto, M.M.</Hi><br />
        <span style={{ fontSize: 11, color: "#666" }}>NIP. 19720815 199503 1 002</span>
      </div>
    </div>
    <div style={{ marginTop: 12, padding: "10px 12px", background: "var(--warn-tint)", borderRadius: 6, fontSize: 12, color: "var(--warn)", display: "flex", gap: 8, alignItems: "center" }}>
      <Icon name="info" size={14} /> 1 field perlu verifikasi: lampiran (3) — pastikan nomor laporan polisi sudah benar.
    </div>
  </div>
);

const Hi = ({ children }) => <span style={{ background: "color-mix(in oklab, var(--brand) 15%, white)", padding: "1px 4px", borderRadius: 2, fontWeight: 600 }}>{children}</span>;
const Warn = ({ children }) => <span style={{ background: "var(--warn-tint)", color: "var(--warn)", padding: "1px 4px", borderRadius: 2, fontWeight: 600 }}>{children}</span>;

const DrafterExport = () => (
  <div>
    <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>Draft siap diekspor</h3>
    <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 4 }}>Pilih format ekspor. Data akan otomatis tersimpan di repository dan masuk monitoring Biro.</p>
    <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10 }}>
      {[
        { fmt: "Word", ic: "doc", desc: ".docx editable" },
        { fmt: "PDF", ic: "doc", desc: "Final, tanda tangan digital" },
        { fmt: "Submit ke alur", ic: "send", desc: "Otomatis ke UAPPB-W" },
      ].map(o => (
        <button key={o.fmt} className="card-hover" style={{ padding: 14, textAlign: "left", border: "1px solid var(--line)", borderRadius: "var(--radius)", background: "var(--bg-elev)" }}>
          <Icon name={o.ic} size={18} style={{ color: "var(--brand)" }} />
          <div style={{ fontWeight: 700, fontSize: 14, marginTop: 8 }}>{o.fmt}</div>
          <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>{o.desc}</div>
        </button>
      ))}
    </div>
  </div>
);

window.ScreenDocuments = ScreenDocuments;
