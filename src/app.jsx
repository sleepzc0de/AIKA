// Main app — orchestrates routes, role, theme tweak
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "modern",
  "density": "comfortable"
}/*EDITMODE-END*/;

const App = () => {
  const [route, setRoute] = useState("dashboard");
  const [role, setRole] = useState("operator");
  const [tweaks, setTweak] = window.useTweaks ? window.useTweaks(TWEAK_DEFAULTS) : [TWEAK_DEFAULTS, () => {}];

  // Apply theme to root
  useEffect(() => {
    const themeAttr = tweaks.theme === "modern" ? "" : tweaks.theme;
    if (themeAttr) document.documentElement.setAttribute("data-theme", themeAttr);
    else document.documentElement.removeAttribute("data-theme");
  }, [tweaks.theme]);

  let screen;
  switch (route) {
    case "broset": screen = <ScreenBroset />; break;
    case "repository": screen = <ScreenRepository />; break;
    case "documents": screen = <ScreenDocuments />; break;
    case "knowledge": screen = <ScreenKnowledge />; break;
    case "learning": screen = <ScreenLearning />; break;
    case "analytics": screen = <ScreenAnalytics />; break;
    default: screen = <ScreenDashboard role={role} setRoute={setRoute} />;
  }

  const TweaksPanel = window.TweaksPanel;
  const TweakSection = window.TweakSection;
  const TweakRadio = window.TweakRadio;

  return (
    <>
      <Shell route={route} setRoute={setRoute} role={role} setRole={setRole}>
        {screen}
      </Shell>
      {TweaksPanel && (
        <TweaksPanel title="Tweaks">
          <TweakSection title="Tampilan">
            <TweakRadio
              label="Tema"
              value={tweaks.theme}
              onChange={v => setTweak("theme", v)}
              options={[
                { value: "modern", label: "Modern" },
                { value: "formal", label: "Formal" },
                { value: "ai", label: "AI Dark" },
              ]}
            />
          </TweakSection>
        </TweaksPanel>
      )}
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
