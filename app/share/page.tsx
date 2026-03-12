import Link from "next/link";
import { buildForecastForDayKey, formatForecastDate } from "@/lib/forecast";

type SharePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SharePage({ searchParams }: SharePageProps) {
  const params = (await searchParams) ?? {};
  const dayValue = Array.isArray(params.day) ? params.day[0] : params.day;
  const forecast = buildForecastForDayKey(dayValue);

  return (
    <main className="share-shell">
      <article className="share-card glass">
        <p className="eyebrow">emotiondi share card</p>
        <h1>{forecast.theme.title}</h1>
        <p className="share-date">{formatForecastDate(forecast.date)}</p>
        <p className="share-summary">{forecast.theme.summary}</p>
        <div className="share-periods">
          {forecast.periods.map((period) => (
            <section key={period.name}>
              <strong>{period.name}</strong>
              <p>{period.body}</p>
            </section>
          ))}
        </div>
        <blockquote>{forecast.prompt.body}</blockquote>
        <Link className="button button-primary" href="/">
          Return to forecast
        </Link>
      </article>
    </main>
  );
}
