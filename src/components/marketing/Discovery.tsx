import Link from "next/link";
import Image from "next/image";
import { type Lang, SITE_URL } from "@/lib/seo";
import {
  discovery,
  foodPath,
  serviceNames,
  servicePath,
  serviceSlugs,
  toolsPath,
  worksheetSlugs,
  worksheetPath,
} from "@/lib/marketing/discovery";
import { scenes, serviceCopy } from "@/lib/marketing/service-copy";
import { foodCostCopy } from "@/lib/marketing/food-cost-copy";
import { supplierVarianceCopy } from "@/lib/marketing/supplier-variance-copy";
import { toolCopy, toolsUI } from "@/lib/marketing/tool-copy";
import {
  FOOD_COST_PATH,
  SUPPLIER_VARIANCE_PATH,
} from "@/lib/marketing/resources";
import { routes, ui } from "@/lib/marketing/ui";
import { JsonLd } from "./Shared";
import Icon from "./Icon";
import "@/app/[lang]/discovery.css";

function Collection({
  lang,
  path,
  title,
  entries,
}: {
  lang: Lang;
  path: string;
  title: string;
  entries: { name: string; href: string }[];
}) {
  const root = SITE_URL + "/" + lang;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: title,
        url: root + path,
        inLanguage: lang,
        isPartOf: { "@id": SITE_URL + "/#website" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: entries.map(({ name, href }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            url: root + href,
          })),
        },
      }}
    />
  );
}

/** Visible business directory with a compact variant for the homepage. */
export function ServiceDirectory({
  lang,
  variant = "related",
}: {
  lang: Lang;
  variant?: "home" | "hub" | "related";
}) {
  const d = discovery[lang],
    root = "/" + lang;
  const entries = serviceSlugs.map((key) => ({
    key,
    name: serviceNames[lang][key],
    href: servicePath(key),
  }));
  if (variant === "home")
    return (
      <nav className="shell service-shortcuts" aria-label={d.types}>
        <Link href={root + foodPath}>{d.types}</Link>
        {entries.map(({ name, href }) => (
          <Link key={href} href={root + href}>
            {name}
          </Link>
        ))}
        <Link href={root + toolsPath}>{d.tools}</Link>
      </nav>
    );
  return (
    <section className="shell service-directory">
      {variant === "hub" ? (
        <Collection
          lang={lang}
          path={foodPath}
          title={d.choose}
          entries={entries}
        />
      ) : (
        <h2>{d.choose}</h2>
      )}
      {variant === "hub" && (
        <>
          <Link className="restaurant-entry" href={root + routes.restaurants}>
            <Image src="/assets/marketing/service-tel-aviv.webp" alt="" width={1536} height={1024} priority sizes="(max-width:640px) 92vw, 44vw" />
            <div>
              <h2>{{ he: "מסעדות בשירות מלא", fr: "Restaurants avec service à table", en: "Full-service restaurants" }[lang]}</h2>
              <p>{{ he: "פתחו שולחן, שלחו הזמנה למטבח ופצלו את החשבון בסוף הארוחה.", fr: "Ouvrez une table, envoyez les plats en cuisine et partagez l’addition en fin de repas.", en: "Open a table, send orders to the kitchen and split the bill at the end of the meal." }[lang]}</p>
              <span>{ui[lang].restaurantPlan} <Icon name="arrow" className="directional" /></span>
            </div>
          </Link>
          <h2>{d.types}</h2>
        </>
      )}
      <div className="service-grid">
        {entries.map(({ key, name, href }) => (
          <Link key={href} href={root + href}>
            <Image
              src={`/assets/marketing/${scenes[key].photo}.webp`}
              alt=""
              width={720}
              height={520}
              sizes="(max-width:760px) 45vw, 23vw"
            />
            <h3>
              {name} <Icon name="arrow" className="directional" />
            </h3>
            {variant === "hub" && <p>{serviceCopy[lang][key].description}</p>}
          </Link>
        ))}
      </div>
      <div className="resource-inline-links">
        {variant === "hub" ? (
          <>
            <Link className="text-link" href={root + routes.chains}>
              {ui[lang].chains}
            </Link>
          </>
        ) : (
          <Link className="text-link" href={root + foodPath}>
            {d.all}
          </Link>
        )}
        <Link className="text-link" href={root + toolsPath}>
          {d.tools}
        </Link>
      </div>
    </section>
  );
}

/** All calculator pages use the same public names as their linked worksheets. */
export function ToolLinks({ lang, current }: { lang: Lang; current?: string }) {
  const root = "/" + lang;
  const tools = [
    { href: FOOD_COST_PATH, copy: foodCostCopy[lang] },
    ...worksheetSlugs.map((key) => ({
      href: worksheetPath(key),
      copy: toolCopy[lang][key],
    })),
    { href: SUPPLIER_VARIANCE_PATH, copy: supplierVarianceCopy[lang] },
  ];
  if (current)
    return (
      <section className="shell related-section">
        <h2>{discovery[lang].tools}</h2>
        <div>
          <Link href={root + toolsPath}>
            {discovery[lang].see} <Icon name="arrow" className="directional" />
          </Link>
          {tools
            .filter((tool) => tool.href !== current)
            .map(({ href, copy }) => (
              <Link key={href} href={root + href}>
                {copy.title}
                <Icon name="arrow" className="directional" />
              </Link>
            ))}
        </div>
      </section>
    );
  return (
    <div className="shell tools-directory">
      <Collection
        lang={lang}
        path={toolsPath}
        title={toolsUI[lang].title}
        entries={tools.map(({ href, copy }) => ({ name: copy.title, href }))}
      />
      {tools.map(({ href, copy }) => (
        <Link href={root + href} key={href}>
          <h2>
            {copy.title} <Icon name="arrow" className="directional" />
          </h2>
          <p>{copy.description}</p>
        </Link>
      ))}
    </div>
  );
}
