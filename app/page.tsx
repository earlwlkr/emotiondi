import Link from "next/link";
import { ForecastShare } from "@/components/forecast-share";
import { buildForecastForDate, formatForecastDate } from "@/lib/forecast";

export default function Home() {
  const forecast = buildForecastForDate(new Date());
  const shareHref = `/share?day=${forecast.dayKey}`;

  return (
    <main className="shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Emotional Forecast</p>
          <h1>Atmospheric guidance for your inner weather.</h1>
          <p className="lede">
            emotiondi reads the rhythm of the day and turns it into a reflective
            forecast for your mood, energy, and pace.
          </p>
        </div>
        <div className="hero-card glass">
          <span className="mini-label">Current reading</span>
          <strong>{forecast.theme.title}</strong>
          <p>{forecast.theme.summary}</p>
          <div className="stat-row">
            <div>
              <span>Mood</span>
              <strong>{forecast.theme.mood}/10</strong>
            </div>
            <div>
              <span>Energy</span>
              <strong>{forecast.theme.energy}/10</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section-head">
        <div>
          <p className="eyebrow">Daily Edition</p>
          <h2>{formatForecastDate(forecast.date)}</h2>
        </div>
        <p className="section-note">{forecast.overview}</p>
      </section>

      <section className="forecast-grid">
        {forecast.periods.map((period) => (
          <article key={period.name} className="forecast-card glass">
            <div className="card-head">
              <div>
                <p className="eyebrow">{period.name}</p>
                <h3>{period.title}</h3>
              </div>
              <span className="pill">{period.feel}</span>
            </div>
            <p>{period.body}</p>
            <div className="detail-grid">
              <div>
                <span>Support</span>
                <strong>{period.support}</strong>
              </div>
              <div>
                <span>Watch for</span>
                <strong>{period.watchFor}</strong>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="insight-layout">
        <article className="insight-card glass">
          <p className="eyebrow">Reflective Prompt</p>
          <h3>{forecast.prompt.title}</h3>
          <p>{forecast.prompt.body}</p>
        </article>
        <article className="insight-card glass">
          <p className="eyebrow">Shareable View</p>
          <h3>Send the calm version</h3>
          <p>
            Open a clean forecast card designed for sharing or save a copy of the
            daily text.
          </p>
          <div className="action-row">
            <Link className="button button-primary" href={shareHref}>
              Open share view
            </Link>
            <ForecastShare
              shareHref={shareHref}
              shareText={forecast.shareText}
              title={forecast.theme.title}
            />
          </div>
        </article>
      </section>
    </main>
  );
}
