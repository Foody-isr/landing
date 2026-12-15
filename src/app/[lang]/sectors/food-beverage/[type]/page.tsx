import { EquipmentLinks } from "@/components/marketing/RestaurantSections";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  discovery,
  serviceNames,
  servicePath,
  serviceSlugs,
  foodPath,
  worksheetPath,
  toolsPath,
} from "@/lib/marketing/discovery";
import { scenes, serviceCopy, budgetCopy } from "@/lib/marketing/service-copy";
import { toolCopy } from "@/lib/marketing/tool-copy";
import {
  CallToAction,
  FaqSection,
  JsonLd,
} from "@/components/marketing/Shared";
import { routes, ui } from "@/lib/marketing/ui";
import {
  getContentMetadata,
  resolveLang,
  SITE_URL,
  SUPPORTED_LANGS,
} from "@/lib/seo";
import "../../../discovery.css";

type Props = { params: Promise<{ lang: string; type: string }> };
export const dynamicParams = false;
/** One genuine food-service use case for each public path. */
export function generateStaticParams() {
  return serviceSlugs.map((type) => ({ type }));
}
async function resolve({ params }: Props) {
  const value = await params,
    lang = resolveLang(value.lang);
  const key = serviceSlugs.find((item) => item === value.type);
  if (!key) notFound();
  return { lang, key, path: servicePath(key), copy: serviceCopy[lang][key] };
}
/** Titles and descriptions come from the same translation as the page. */
export async function generateMetadata(props: Props) {
  const { lang, path, copy } = await resolve(props);
  return getContentMetadata(
    lang,
    path,
    copy.title,
    copy.description,
    SUPPORTED_LANGS,
  );
}

/** Business-specific workflows, proof links and the relevant free tool. */
export default async function ServicePage(props: Props) {
  const { lang, key, path, copy } = await resolve(props);
  const d = discovery[lang],
    u = ui[lang],
    scene = scenes[key],
    root = "/" + lang;
  const budget = budgetCopy[lang];
  const breadcrumb = [
    ["Foody POS", ""],
    [d.sector, foodPath],
    [serviceNames[lang][key], path],
  ];
  return (
    <main id="main-content" className="service-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumb.map(([name, href], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: SITE_URL + root + href,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: copy.title,
          url: SITE_URL + root + path,
          description: copy.description,
          inLanguage: lang,
          isPartOf: { "@id": SITE_URL + "/#website" },
          about: { "@id": SITE_URL + "/#restaurant-software" },
          publisher: { "@id": SITE_URL + "/#organization" },
          image:
            SITE_URL + "/assets/marketing/panorama-" + scene.hero + ".webp",
        }}
      />
      <nav className="service-nav shell" aria-label={d.sector}>
        <Link href={root + foodPath}>{d.sector}</Link>
        <details className="service-types">
          <summary>{d.types}</summary>
          <div>
            <Link href={root + routes.restaurants}>{u.restaurantPlan}</Link>
            {serviceSlugs.map((slug) => (
              <Link
                key={slug}
                href={root + servicePath(slug)}
                aria-current={slug === key ? "page" : undefined}
              >
                {serviceNames[lang][slug]}
              </Link>
            ))}
          </div>
        </details>
        <Link href={root + routes.equipment}>{u.equipment}</Link>
        <Link href={root + toolsPath}>{d.tools}</Link>
      </nav>
      <header className="service-head shell">
        <span>{copy.label}</span>
        <h1>{copy.heading}</h1>
        <div>
          <Link className="button button-dark" href={root + "/contact?offer=restaurant"}>
            {u.demo}
          </Link>
          <Link className="text-link" href={root + "/pricing#plan-restaurant"}>
            {u.pricing}
          </Link>
        </div>
      </header>
      <Image
        className="service-hero-photo"
        src={`/assets/marketing/panorama-${scene.hero}.webp`}
        width={2022}
        height={778}
        priority
        fetchPriority="high"
        sizes="100vw"
        alt={copy.alt}
      />
      <section className="shell service-use">
        <h2>{copy.story}</h2>
        <p>{copy.description}</p>
        <div className="service-split">
          <Image
            src={`/assets/marketing/${scene.photo}.webp`}
            width={1536}
            height={1024}
            alt=""
            sizes="(max-width:760px) 92vw, 45vw"
          />
          <div>
            {copy.steps.map(([heading, body, href], i) => (
              <details key={heading} name="workflow" open={i === 0}>
                <summary>{heading}</summary>
                <p>{body}</p>
                <Link href={root + href}>
                  {href.startsWith("/help") ? d.support : u.ordering}
                </Link>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="service-case">
        <div className="shell">
          <h2>{copy.example}</h2>
          <div>
            <p>{copy.detail}</p>
            <Link href={root + worksheetPath(scene.tool)}>
              {toolCopy[lang][scene.tool].title}
            </Link>
          </div>
        </div>
      </section>
      <EquipmentLinks lang={lang} />
      <section className="shell service-budget">
        <h2>{budget.question[key]}</h2>
        <div>
          {(
            [
              [budget.software, "plan-restaurant"],
              [budget.setup, "setup-fees"],
              [budget.support, "premium-support"],
            ] as const
          ).map(([[title, body], id]) => (
            <div key={id}>
              <h3>
                <Link href={root + "/pricing#" + id}>{title}</Link>
              </h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <FaqSection lang={lang} items={copy.faq} />
      <CallToAction lang={lang} showPricing offer="restaurant" />
    </main>
  );
}
