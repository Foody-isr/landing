import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/seo";
import { discovery, foodPath } from "@/lib/marketing/discovery";
import { hospitality } from "@/lib/marketing/hospitality";
import { moduleChoice, pricingRates } from "@/lib/marketing/pricing";
import { productPages } from "@/lib/marketing/product-pages";
import { productLabel, productPath } from "@/lib/marketing/products";
import { moduleLabels, productNavigation, routes, ui } from "@/lib/marketing/ui";
import Icon from "./Icon";
import ProductMentions from "./ProductMentions";
import TableScreens from "./TableScreens";
import styles from "./Hospitality.module.css";

type Props = { lang: Lang };

function ArrowLink({ href, children }: { href: string; children: string }) {
  return (
    <Link className={styles.link} href={href}>
      {children}<Icon name="arrow" className="directional" />
    </Link>
  );
}

export function HospitalityHero({ lang }: Props) {
  const copy = hospitality[lang];
  const root = "/" + lang;
  const photos = [
    ["service/register-victa-mini-" + lang, moduleLabels[lang].restaurant, routes.restaurants],
    ["service/order-" + lang, moduleLabels[lang].ordering, routes.ordering],
    ["service/tickets-" + lang, productLabel(lang, "kitchen-display"), productPath("kitchen-display")],
    ["cuisine-service", moduleLabels[lang].kitchen, routes.kitchen],
  ];
  return (
    <header className={styles.hero}>
      <div className={"shell " + styles.head}>
        <div>
          <p className={styles.eyebrow}>{copy.market}</p>
          <h1>{copy.headline}</h1>
        </div>
        <div>
          <p className={styles.lead}>{copy.lead}</p>
          <div className={styles.actions}>
            <Link className="button button-dark" href={root + "/contact"}>{ui[lang].demo}</Link>
            <a className={styles.link} href="#business-types">{copy.explore}<Icon name="chevron" /></a>
          </div>
        </div>
      </div>
      <div className={styles.strip}>
        {photos.map(([name, label, href], index) => (
          <Link key={href} href={root + href}>
            <Image src={"/assets/marketing/" + name + ".webp"} fill alt=""
              sizes="(max-width: 760px) 48vw, (max-width: 1800px) 24vw, 430px"
              priority={index === 0} fetchPriority={index === 0 ? "high" : undefined} />
            <span>{label}<Icon name="arrow" className="directional" /></span>
          </Link>
        ))}
      </div>
    </header>
  );
}

/** The native choice keeps the localized examples usable without hydration. */
export function DayAtWork({ lang }: Props) {
  const copy = hospitality[lang];
  return (
    <section id="features" className={styles.dark}>
      <div className="shell">
        <h2 id="day-title">{copy.day}</h2>
        <div role="group" aria-labelledby="day-title" className={styles.day}>
          {(["inventory", "promotions", "shifts"] as const).map((slug, index) => {
            const moment = copy.moments[slug];
            const screen = productPages[slug];
            const capture = screen.capture(lang);
            return (
              <div key={slug} className={styles.moment}>
                <input type="radio" id={slug} name="service-moment" aria-controls={slug + "-example"}
                  defaultChecked={!index} />
                <label htmlFor={slug}>{moment.when}</label>
                <article id={slug + "-example"} data-service-example={slug} className={styles.panel}>
                  <div>
                    <h3>{moment.title}</h3>
                    <p>{moment.body}</p>
                    <ArrowLink href={"/" + lang + productPath(slug)}>{productLabel(lang, slug)}</ArrowLink>
                  </div>
                  <a href={capture} target="_blank" rel="noopener noreferrer" className={styles.capture}>
                    <Image src={capture} alt={screen[lang].caption} width={1296} height={810} unoptimized />
                    <span>{copy.enlarge}<Icon name="search" /></span>
                  </a>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CounterEquipment({ lang }: Props) {
  const copy = hospitality[lang];
  return (
    <section className={styles.hardware} id="equipment">
      <div className={"shell " + styles.pair}>
        <div className={styles.photo}>
          <Image fill src={"/assets/marketing/service/victa-portable-" + lang + ".webp"}
            alt={copy.workstation} sizes="(max-width: 760px) 92vw, 45vw" />
        </div>
        <div>
          <h2>{copy.hardware}</h2>
          {(["pos", "hardware", "equipment"] as const).map(key => (
            <div className={styles.device} key={key}>
              <ArrowLink href={"/" + lang + routes[key]}>{ui[lang][key]}</ArrowLink>
              <p>{copy.devices[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HospitalityPlans({ lang }: Props) {
  const copy = hospitality[lang];
  const root = "/" + lang;
  return (
    <section className={"shell " + styles.plans} id="plans">
      <div className={styles.head}>
        <h2>{copy.plans}</h2>
        <p className={styles.lead}>{copy.choose}</p>
      </div>
      <div className={styles.columns}>
        {productNavigation.map(({ key, plan, href }) => (
          <div key={plan} data-sector-plan={plan}>
            <h3><ArrowLink href={root + href}>{ui[lang][key]}</ArrowLink></h3>
            <p>{copy.scope[plan]}</p>
            <p className={styles.price}><bdi dir="ltr">{pricingRates[plan]} ₪</bdi> {moduleChoice[lang].unit}</p>
            <Link className="text-link" href={root + "/pricing#plan-" + plan}>{ui[lang].viewPlan}</Link>
          </div>
        ))}
      </div>
      <p className={styles.notes}>{copy.terms} <Link href={root + "/pricing"}>{ui[lang].pricing}</Link></p>
    </section>
  );
}

export function TableService({ lang }: Props) {
  const copy = hospitality[lang];
  const root = "/" + lang;
  const shots = {
    table: { src: "/assets/marketing/bistrot-france.webp", href: productPath("qr-ordering"), label: productLabel(lang, "qr-ordering") },
    pass: { src: "/assets/marketing/service/tickets-" + lang + ".webp", href: productPath("kitchen-display"), label: productLabel(lang, "kitchen-display") },
    payment: { src: "/assets/marketing/service/victa-portable-" + lang + ".webp", href: routes.hardware, label: ui[lang].hardware },
  };
  return (
    <section id="features" className={"shell " + styles.dinner}>
      <div className={styles.head}>
        <h2>{copy.dinner}</h2>
        <p className={styles.lead}>{copy.dinnerIntro}</p>
      </div>
      {(["table", "pass", "payment"] as const).map(key => {
        const shot = shots[key], scene = copy.scenes[key];
        const screen = key === "pass" ? productPages["kitchen-display"] : null;
        return (
          <article className={styles.pair} key={key} id={"service-" + key}>
            {key === "table" ? (
              <div className={styles.tableScreens}>
                <Image fill src={shot.src} alt="" sizes="(max-width:760px) 92vw, 45vw" />
                <TableScreens
                  lang={lang}
                  tabletAlt={scene.alt}
                  guestAlt={copy.scenes.table.guestAlt}
                  guestLabel={copy.scenes.table.guestLabel}
                  enlarge={copy.enlarge}
                  close={ui[lang].close}
                />
              </div>
            ) : (
              <div className={styles.photo}>
                <Image fill src={shot.src} alt={scene.alt} sizes="(max-width:760px) 92vw, 45vw" />
                {screen && (
                  <a href={screen.capture(lang)} className={styles.inset} target="_blank" rel="noopener noreferrer">
                    <Image width={1536} height={930} src={screen.capture(lang)} alt={screen[lang].caption} unoptimized />
                    <span>{copy.enlarge}<Icon name="search" /></span>
                  </a>
                )}
              </div>
            )}
            <div>
              <p className={styles.eyebrow}>{scene.when}</p>
              <h3>{scene.title}</h3>
              <p>{scene.body}</p>
              <p className={styles.detail}>
                <ProductMentions lang={lang} currentHref={routes.restaurants}>{scene.detail}</ProductMentions>
              </p>
              <ArrowLink href={root + shot.href}>{shot.label}</ArrowLink>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function OpeningChecklist({ lang }: Props) {
  const copy = hospitality[lang];
  return (
    <section className={styles.dark} id="opening">
      <div className="shell">
        <div className={styles.head}>
          <h2>{copy.start}</h2>
          <p className={styles.lead}>{copy.preparation}</p>
        </div>
        <div className={styles.columns} id="verifone">
          {(["pos", "equipment", "payments"] as const).map(key => (
            <div key={key}>
              <h3>{copy.checks[key].title}</h3>
              <p>{copy.checks[key].body}</p>
              <ArrowLink href={"/" + lang + routes[key]}>{ui[lang][key]}</ArrowLink>
            </div>
          ))}
        </div>
        <div className={styles.actions}>
          <Link className="button button-light" href={"/" + lang + "/contact?offer=restaurant"}>{ui[lang].demo}</Link>
          <ArrowLink href={"/" + lang + foodPath}>{discovery[lang].all}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
