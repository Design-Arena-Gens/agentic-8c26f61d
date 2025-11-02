import { trendingDesigns2025 } from "@/data/trendingDesigns";

const categoryLabels = new Map([
  ["streetwear", "Streetwear"],
  ["minimal", "Minimalizm"],
  ["retro", "Retro Future"],
  ["techwear", "Techwear"],
  ["eco", "Eko"],
  ["sport", "Sport Luxe"],
  ["art", "Sztuka"],
  ["luxury", "Luxury Tech"],
  ["pop", "Pop Culture"],
  ["fantasy", "Fantasy Core"],
  ["anime", "Anime Glitch"],
  ["festival", "Festival"],
  ["collab", "Collab IP"],
  ["activism", "Aktywizm"],
  ["glow", "Glowprint"],
  ["y2k", "Y2K"],
  ["astro", "Astrocore"],
  ["gaming", "Gaming"],
  ["metal", "Metal Revival"],
  ["surreal", "Surrealizm"],
  ["typography", "Typografia"],
  ["photo", "Foto Collage"],
  ["pattern", "Patchwork"],
  ["abstract", "Bio-Abstract"],
  ["illustration", "Ilustracja"],
]);

const totalSales = trendingDesigns2025.reduce(
  (sum, item) => sum + item.avgMonthlySales,
  0,
);

const averageRating =
  trendingDesigns2025.reduce((sum, item) => sum + item.rating, 0) /
  trendingDesigns2025.length;

const explosiveLeaders = trendingDesigns2025
  .filter((item) => item.salesVelocity === "explosive")
  .slice(0, 3);

const highestRated = [...trendingDesigns2025]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3);

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-slate-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/30 via-transparent to-cyan-500/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-14 px-6 py-16 lg:px-12 lg:py-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
                Report 2025 · Top 25 Print Graphics
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                25 najlepiej sprzedających się grafik na koszulki i bluzy w
                trendach 2025
              </h1>
              <p className="text-lg text-slate-200 sm:text-xl">
                Kuratowany przegląd projektów, które w 2025 roku notują rekordowe
                wyniki sprzedaży, najwyższe oceny klientów i viralową
                rozpoznawalność w e-commerce, dropshippingu oraz limitowanych
                dropach.
              </p>
            </div>
            <dl className="grid w-full max-w-xl grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-300">
                  Średnia ocena kolekcji
                </dt>
                <dd className="text-3xl font-semibold text-white">
                  {averageRating.toFixed(2)}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-300">
                  Średnia sprzedaż / mies.
                </dt>
                <dd className="text-3xl font-semibold text-white">
                  {(totalSales / trendingDesigns2025.length).toLocaleString(
                    "pl-PL",
                    { maximumFractionDigits: 0 },
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-300">
                  Liczba nisz
                </dt>
                <dd className="text-3xl font-semibold text-white">
                  {
                    new Set(trendingDesigns2025.map((item) => item.category))
                      .size
                  }
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-slate-300">
                  Łączny wolumen mies.
                </dt>
                <dd className="text-3xl font-semibold text-white">
                  {totalSales.toLocaleString("pl-PL")}
                </dd>
              </div>
            </dl>
          </div>

          <section className="grid gap-6 md:grid-cols-3">
            {explosiveLeaders.map((item) => (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10"
              >
                <div
                  className="absolute inset-0 opacity-70 mix-blend-screen transition group-hover:opacity-90"
                  style={{
                    background: `radial-gradient(circle at 20% 20%, ${item.dominantColors[0]}33, transparent 55%), radial-gradient(circle at 80% 80%, ${item.dominantColors[1]}55, transparent 60%)`,
                  }}
                />
                <div className="relative space-y-4">
                  <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    Największy hype
                  </span>
                  <h2 className="text-xl font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-sm text-slate-200">{item.slogan}</p>
                  <p className="text-sm text-slate-300">
                    {item.shortDescription}
                  </p>
                  <dl className="grid grid-cols-2 gap-3 text-xs text-slate-200">
                    <div className="space-y-1">
                      <dt className="uppercase tracking-wide text-slate-400">
                        Sprzedaż mies.
                      </dt>
                      <dd className="text-base font-semibold text-white">
                        {item.avgMonthlySales.toLocaleString("pl-PL")}
                      </dd>
                    </div>
                    <div className="space-y-1">
                      <dt className="uppercase tracking-wide text-slate-400">
                        Ocena kupujących
                      </dt>
                      <dd className="text-base font-semibold text-white">
                        {item.rating.toFixed(2)}
                      </dd>
                    </div>
                  </dl>
                  <ul className="flex flex-wrap gap-2 text-xs text-white">
                    {item.hashtags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-black/40 px-3 py-1 font-medium tracking-wide"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </section>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 lg:px-12">
        <section className="py-16">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">
            Kompletny katalog bestsellerów 2025
          </h2>
          <p className="mt-4 max-w-3xl text-base text-slate-300">
            Lista obejmuje projekty, które osiągnęły najwyższe wyniki sprzedażowe
            i ratingowe w sklepach DTC, marketplace&apos;ach, na platformach
            creatorskich oraz w kampaniach dropshippingowych. Obejmuje zarówno
            grafiki na koszulki, jak i bluzy — gotowe do wdrożenia w kolejnych
            dropach.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {trendingDesigns2025.map((item) => (
              <article
                key={item.id}
                className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-xl shadow-slate-900/40 transition hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900/80"
              >
                <div
                  className="absolute inset-0 opacity-30 transition group-hover:opacity-40"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${item.dominantColors[0]}, ${item.dominantColors[1]})`,
                  }}
                />
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="inline-flex items-center rounded-full bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    {categoryLabels.get(item.category) ?? item.category}
                  </span>
                </div>
                <p className="relative text-sm text-slate-200">
                  {item.shortDescription}
                </p>
                <blockquote className="relative rounded-2xl bg-black/40 p-4 text-sm text-slate-200">
                  <p className="font-medium text-white">„{item.slogan}”</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                    Historia sukcesu
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{item.heroStory}</p>
                </blockquote>

                <dl className="relative grid grid-cols-3 gap-4 text-xs text-slate-200">
                  <div>
                    <dt className="uppercase tracking-wide text-slate-400">
                      Ocena klientów
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-white">
                      {item.rating.toFixed(2)}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wide text-slate-400">
                      Sprzedaż / mies.
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-white">
                      {item.avgMonthlySales.toLocaleString("pl-PL")}
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wide text-slate-400">
                      Pozycja cenowa
                    </dt>
                    <dd className="mt-1 text-lg font-semibold text-white">
                      {item.pricePoint === "premium"
                        ? "Premium"
                        : item.pricePoint === "mid"
                          ? "Średnia"
                          : "Value"}
                    </dd>
                  </div>
                </dl>

                <div className="relative grid gap-3 rounded-2xl bg-black/35 p-4 text-xs text-slate-200 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="uppercase tracking-wide text-slate-400">
                      Wgląd klientów
                    </p>
                    <ul className="space-y-1 text-sm">
                      {item.customerInsights.map((insight) => (
                        <li key={insight} className="leading-relaxed">
                          • {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <p className="uppercase tracking-wide text-slate-400">
                      Tipy wdrożeniowe
                    </p>
                    <ul className="space-y-1 text-sm">
                      {item.launchTips.map((tip) => (
                        <li key={tip} className="leading-relaxed">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative grid gap-3 rounded-2xl bg-slate-950/60 p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                    <span>Najlepiej sprawdza się dla</span>
                  </div>
                  <ul className="flex flex-wrap gap-2 text-xs text-white">
                    {item.bestFor.map((useCase) => (
                      <li
                        key={useCase}
                        className="rounded-full bg-white/10 px-3 py-1 font-medium"
                      >
                        {useCase}
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-2xl border border-dashed border-white/20 bg-black/30 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      Prompt dla generatywnych narzędzi
                    </p>
                    <p className="mt-2 text-sm text-slate-200">{item.aiPrompt}</p>
                  </div>
                </div>
                <ul className="relative flex flex-wrap gap-2 text-[11px] text-white">
                  {item.hashtags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-white/10 px-3 py-1 font-semibold uppercase tracking-wide"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <div>
            <h2 className="text-2xl font-semibold text-white md:text-3xl">
              Top 3 grafiki z najwyższymi ocenami kupujących
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Zestawienie pozycji, które otrzymały najwyższe recenzje (4,85+)
              przy dużym wolumenie sprzedaży. Idealne jako benchmark jakości
              produkcji i obsługi klienta.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {highestRated.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-lg shadow-slate-950/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    {item.rating.toFixed(2)}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-200">
                  {item.shortDescription}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-slate-300">
                  {item.bestFor.map((useCase) => (
                    <li key={useCase}>• {useCase}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="py-16">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 p-10">
            <h2 className="text-2xl font-semibold text-white md:text-3xl">
              Jak wykorzystać zestawienie
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="space-y-3 rounded-2xl bg-black/40 p-5">
                <h3 className="text-lg font-semibold text-white">
                  Od razu do druku
                </h3>
                <p className="text-sm text-slate-300">
                  Użyj promptów, aby wygenerować warianty w Midjourney, Adobe
                  Firefly czy Stable Diffusion, a następnie przygotuj pliki pod
                  sitodruk, DTF lub sublimację.
                </p>
              </div>
              <div className="space-y-3 rounded-2xl bg-black/40 p-5">
                <h3 className="text-lg font-semibold text-white">
                  Skaluj kolekcję
                </h3>
                <p className="text-sm text-slate-300">
                  Łącz projekty z pokrewnych nisz w kapsułowe dropy i
                  wykorzystaj rekomendowane bundle (np. dodatki, akcesoria,
                  digital perks) do podniesienia AOV.
                </p>
              </div>
              <div className="space-y-3 rounded-2xl bg-black/40 p-5">
                <h3 className="text-lg font-semibold text-white">
                  Zainspiruj kampanie
                </h3>
                <p className="text-sm text-slate-300">
                  Zastosuj wskazówki produkcyjne oraz wglądy klientów, aby
                  tworzyć działania marketingowe, które rezonują z odbiorcami i
                  wzmacniają wartość marki.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
