import { NewsletterForm } from "../components/NewsletterForm";
import { useTheme } from "../context/ThemeContext";

export function PreferencesPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main>
      <section className="preferences">
        <div className="container">
          <h1>Preferenze</h1>

          <div className="preferences__stack">
            <div className="preferences__card">
              <div className="preferences__row">
                <div>
                  <h2>Tema</h2>
                  <p className="feed__status">
                    Attuale: <strong>{theme}</strong>
                  </p>
                </div>
                <button type="button" className="theme-toggle" onClick={toggleTheme}>
                  Passa a {theme === "dark" ? "light" : "dark"}
                </button>
              </div>
            </div>

            <div className="preferences__card">
              <h2>Newsletter</h2>
              <p className="feed__status">Lascia i tuoi dati per ricevere il digest (demo locale).</p>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
