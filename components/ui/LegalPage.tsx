import { PageHero } from "./PageHero";

type Section = { heading: string; body: string[] };

/** Shared layout for the policy pages. */
export function LegalPage({ title, path, updated, sections }: { title: string; path: string; updated: string; sections: Section[] }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ name: title, path }]} description={`Last updated: ${updated}`} />
      <article className="container-page section">
        <div className="max-w-3xl">
          <p className="mb-10 rounded-xl border border-amber/50 bg-amber/10 p-4 text-sm">
            Placeholder text. Have these terms reviewed and adjusted for your business before launch.
          </p>
          {sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl font-bold">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-muted">{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
