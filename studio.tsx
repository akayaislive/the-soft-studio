// @ts-nocheck
"use client";
import { useState as state, useEffect, useRef } from "react";
import {
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  ArrowLeft,
  Gift,
  Sparkles,
  Mail,
  Flower2,
  MessageCircle,
  RotateCw,
  Plus,
  Minus,
  Download,
  Maximize,
  ChevronRight,
  Search,
  Check,
  Star,
} from "lucide-react";
import { defaults, insta, palette } from "./config";
const nav = {
  "": "Home",
  collection: "Collection",
  customize: "Customize",
  about: "About Me",
  gallery: "Gallery",
  contact: "Contact",
};
const advance = "A 50% advance payment is required to confirm your order.";
const cancellation = "If you cancel a confirmed order, the 50% advance is non-refundable, except where a refund is required by law.";

function OrderNotice({ full = false }) {
  return (
    <div className="orderNotice">
      <strong>50% advance · Cancellation policy</strong>
      <p>{advance} {cancellation}</p>
      {full ? (
        <>
          <p>The advance counts towards your total. We’ll agree on the payment method and when the remaining 50% is due before you pay.</p>
          <p>This cancellation policy applies only when you choose to cancel. It does not limit your legal rights if the studio cancels, fails to deliver or supplies an incorrect or defective item.</p>
        </>
      ) : (
        <a className="text" href="?page=terms" target="_blank" rel="noreferrer">Read Terms &amp; Conditions ↗</a>
      )}
    </div>
  );
}
const policies = {
  privacy:
    "Your wishlist and saved designs stay on this device. The contact page prepares a draft on your device. Your details are shared with the artist only when you send the message in your chosen app. Files selected for reference stay on your device. Instagram, WhatsApp and email use their own privacy terms.",
  shipping:
    "Include your PIN code and preferred date. I’ll check the creation time, shipping cost and delivery options before confirming your order.",
  "custom-orders":
    "We’ll agree on yarn, size, price and timing before I start. Handmade pieces can vary slightly. Contact me as early as possible for changes.",
  terms:
    "Enquiries are free. Before you pay, we’ll agree on the design, size, colours, total price, shipping charges and estimated timeline. Handmade pieces may vary slightly from reference photos.",
  care: "Store your piece somewhere dry and avoid pulling the yarn. Ask for fibre-specific cleaning advice before washing. Keep small removable parts away from young children.",
};
const labels = {
  checkout: "Checkout",
  privacy: "Privacy Policy",
  shipping: "Shipping Information",
  "custom-orders": "Custom Order Policy",
  terms: "Terms & Conditions",
  care: "Care Instructions",
  faq: "FAQs",
  process: "How It Works",
  gifts: "Gift Finder",
  wishlist: "Wishlist",
  basket: "Enquiry Basket",
  ...nav,
};
const price = (p) =>
  p.price ? "₹" + Number(p.price).toLocaleString("en-IN") : "Price on Request";
const link = (p) => "?page=product/" + p.id;
function Logo() {
  return (
    <a className="logo" href="?page=">
      <img src="./favicon.svg" alt="" />
      The Soft Studio
    </a>
  );
}
function Ig() {
  return (
    <a
      aria-label="Instagram"
      className="icon"
      href={insta}
      target="_blank"
      rel="noreferrer"
    >
      <svg
        width="23"
        height="23"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.3" />
        <circle cx="17.5" cy="6.6" r=".45" />
      </svg>
    </a>
  );
}
function Btn({ href, children, light = false, ...props }) {
  let C = href ? "a" : "button";
  return (
    <C className={"btn " + (light ? "light" : "")} href={href} {...props}>
      {children}
    </C>
  );
}
function Title({ title, note }) {
  return (
    <div className="title">
      <div className="flourish">
        ﹏ <Heart size={17} fill="currentColor" /> ﹏
      </div>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}
function tomorrowLocal(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12);
  return [next.getFullYear(), String(next.getMonth()+1).padStart(2,"0"), String(next.getDate()).padStart(2,"0")].join("-");
}
function FutureDate({name, value, onChange}) {
  const [min, setMin] = state(() => tomorrowLocal());
  const [warning, warn] = state(false);
  useEffect(() => {
    const refresh = () => setMin(tomorrowLocal());
    const timer = setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => { clearInterval(timer); window.removeEventListener("focus",refresh); };
  }, []);
  useEffect(() => {
    if (value && value < min) { onChange(""); warn(true); }
  }, [min, value]);
  return <label>{name}
    <input type="date" name={name} min={min} value={value || ""}
      onFocus={() => setMin(tomorrowLocal())}
      onChange={e=>{
        const day = e.currentTarget.value;
        const invalid = !!day && (e.currentTarget.validity.rangeUnderflow || day < tomorrowLocal());
        warn(invalid);
        onChange(invalid ? "" : day);
      }} />
    <small role="status">{warning ? "Please choose a future date." : "Tomorrow or later"}</small>
  </label>;
}
function Field({ name, value, onChange, choices, ...rest }) {
  if (rest.type === "date") return <FutureDate name={name} value={value} onChange={onChange}/>;
  let C = choices ? "select" : rest.rows ? "textarea" : "input";
  return (
    <label>
      {name}
      <C
        name={name}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        {...rest}
      >
        {choices?.map((c) => <option key={c}>{c}</option>)}
      </C>
    </label>
  );
}
function Modal({ close, children }) {
  let d = useRef();
  useEffect(() => {
    d.current.showModal();
  }, []);
  return (
    <dialog
      ref={d}
      onCancel={close}
      onClick={(e) => {
        if (e.target === d.current) close();
      }}
    >
      <div className="dialog">
        <button className="close icon" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
function useLocal(key) {
  const [v, set] = state([]);
  useEffect(() => {
    try {
      set(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {}
  }, []);
  return [
    v,
    (x) => {
      set(x);
      localStorage.setItem(key, JSON.stringify(x));
    },
  ];
}
export default function Studio({ route }) {
  const [cfg, config] = state(defaults),
    [ready, loaded] = state(false),
    [menu, toggle] = state(false),
    [wish, fav] = useLocal("studio17-faves"),
    [bag, save] = useLocal("studio17-bag"),
    [popup, show] = state(null),
    [msg, say] = state(""),
    [small, shrink] = state(false);
  useEffect(() => {
    loaded(true);
    const scroll = () => shrink(scrollY > 45);
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    if (msg) {
      let t = setTimeout(() => say(""), 2800);
      return () => clearTimeout(t);
    }
  }, [msg]);
  const products = cfg.products,
    p = products.find((x) => link(x) === "?page=" + route);
  function heart(x) {
    let on = wish.includes(x.id);
    return (
      <button
        className={"icon save " + (on ? "on" : "")}
        aria-label={(on ? "Remove from" : "Add to") + " wishlist"}
        onClick={() => {
          fav(on ? wish.filter((i) => i !== x.id) : [...wish, x.id]);
          say(on ? "Removed from wishlist" : "Saved to wishlist ♥");
        }}
      >
        <Heart fill={on ? "currentColor" : "none"} />
      </button>
    );
  }
  function add(x, design = "", qty = 1) {
    save([...bag, { id: x.id, design, qty: +qty }]);
    say("Saved in your enquiry basket");
  }
  const enquiry = (text = "") => "?page=checkout#" + encodeURIComponent(text);
  function Cards({ list = products, gallery = false }) {
    return list.length ? (
      <div className={"cards " + (gallery ? "photos" : "")}>
        {list.map((x, i) => (
          <article key={x.id}>
            <div className="picture">
              <a
                href={gallery ? undefined : link(x)}
                onClick={gallery ? () => show({ list, i }) : undefined}
                tabIndex={0}
                onKeyDown={(e) =>
                  gallery && e.key === "Enter" && show({ list, i })
                }
              >
                <img loading="lazy" src={x.image} alt={x.name} />
              </a>
              {heart(x)}
              <button className="quick" onClick={() => show({ list, i })}>
                {gallery ? "Enlarge" : "Quick view"}
              </button>
            </div>
            <small>
              {x.category} {x.sample ? " · Sample design" : ""}
            </small>
            <h3>
              <a href={link(x)}>{x.name}</a>
            </h3>
            {!gallery && (
              <div className="row between">
                <span>{price(x)}</span>
                <a className="text" href={link(x)}>
                  Details ↗
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    ) : (
      <div className="center">
        <img
          width="100"
          style={{ borderRadius: "50%" }}
          src="./p3.webp"
          alt="Tiny frog"
        />
        <h3>No designs here yet</h3>
        <Btn href="?page=collection">Browse all designs</Btn>
      </div>
    );
  }
  function Home() {
    return (
      <>
        <div className="hero">
          <div className="world">
            {["Teddy", "Bunny", "Duck", "Frog"].map(
              (n, i) =>
                products.find((x) => x.model === String(i)) && (
                  <a
                    aria-label={"Explore " + n}
                    key={n}
                    className={"spot spot" + i}
                    href={link(products.find((x) => x.model === String(i)))}
                  >
                    <Heart fill="currentColor" />
                  </a>
                ),
            )}
          </div>
          <div className="intro">
            <div className="script">
              Made by hand, straight from the heart. ♡
            </div>
            <h1>
              Turning Little
              <br />
              Threads Into
              <br />
              <em>Big Smiles.</em>
            </h1>
            <p>
              Discover handmade crochet creations, adorable little companions
              and personalized gifts, thoughtfully crafted with love, patience
              and imagination.
            </p>
            <div className="row">
              <Btn href="?page=collection">
                Explore My Collection <ArrowRight />
              </Btn>
              <Btn light href="?page=customize">
                <Sparkles /> Customize Your Own
              </Btn>
            </div>
          </div>
        </div>
        <div className="ribbon">
          <a href="?page=about">
            <Star />2 Years of Crochet Experience
          </a>
          <b>✿</b>
          <a href="?page=process">
            <Heart />
            Handmade Creations
          </a>
          <b>✿</b>
          <a href="?page=customize">
            <Gift />
            Personalized Orders
          </a>
        </div>
        <section>
          <Title
            title="A Little Something for Everyone"
            note="Explore a world of handmade happiness."
          />
          <div className="categories">
            {[...new Set(products.map((x) => x.category))].map((c) => (
              <a key={c} href={"?page=collection&category=" + encodeURIComponent(c)}>
                <img
                  src={products.find((x) => x.category === c).image}
                  alt=""
                />
                {c}
              </a>
            ))}
          </div>
        </section>
        <section>
          <Title
            title="Made With Love"
            note="Every stitch tells a little story."
          />
          <Cards list={products.slice(0, 4)} />
          <div className="center">
            <Btn href="?page=collection">
              View full collection <ArrowRight />
            </Btn>
          </div>
        </section>
        <div className="strip">
          <Gift size={52} />
          <h2>Find Their Perfect Little Gift</h2>
          <Btn href="?page=gifts">Try the gift finder</Btn>
        </div>
        <About />
        <Process />
        {cfg.reviews && (
          <section>
            <Title title="Little Notes of Happiness" />
            <blockquote>{cfg.reviews}</blockquote>
          </section>
        )}
        <FAQ />
        <Social />
      </>
    );
  }
  function About() {
    const Heading = route === "about" ? "h1" : "h2";
    return (
      <section className="split artistStory" aria-labelledby="artist-heading">
        <figure>
          <img src="./artist.webp" width="1023" height="1537"
            loading={route === "about" ? "eager" : "lazy"}
            alt="The Soft Studio artist crocheting a pink bag at a table surrounded by handmade flowers, dolls and yarn"/>
        </figure>
        <div>
          <div className="script">A little about me ♡</div>
          <Heading id="artist-heading">{cfg.artist ? "Hi, I’m " + cfg.artist : "Meet the artist behind The Soft Studio"}</Heading>
          <div className="artistByline">
            Independent crochet artist &amp; handmade gift creator at The Soft Studio{cfg.city ? " · " + cfg.city : ""}
          </div>
          <p>{cfg.bio}</p>
          <p>I make crochet bouquets, bags, tops and little amigurumi dolls. For a custom piece, tell me who it’s for and one detail you’d love to include. We can choose the colours and size together.</p>
          <div className="artistFacts"><span><Heart size={19}/> 2 years of crochet</span><span><Flower2 size={19}/> Made by hand</span></div>
          <div className="row">
            <Btn href="?page=customize">Plan a custom piece <ArrowRight/></Btn>
            <Btn light href="?page=gallery">Explore my work</Btn>
          </div>
          <div className="artistLinks">
            <a className="text" href={insta} target="_blank" rel="noreferrer">@thesoftstudio17 ↗</a>
            {cfg.phone && <a className="text" href={"https://wa.me/"+cfg.phone+"?text="+encodeURIComponent("Hi The Soft Studio! I have a crochet idea I’d love to discuss.")} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>}
          </div>
        </div>
      </section>
    );
  }
  function Process() {
    return (
      <section>
        <Title
          title="How It Works"
          note="From a little idea to something beautiful."
        />
        <div className="steps">
          {[
            "Share your idea",
            "Choose colours and details",
            "Confirm your design and price",
            "Made by hand",
            "Packed with care",
            "A little happiness arrives",
          ].map((x, i) => (
            <div key={x}>
              <b>0{i + 1}</b>
              {x}
            </div>
          ))}
        </div>
      </section>
    );
  }
  function FAQ() {
    return (
      <section className="narrow">
        <Title title="A Few Little Questions" />

        {cfg.faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    );
  }
  function Social() {
    return (
      <div className="strip">
        <h2>Let’s Be Instagram Friends!</h2>
        <Btn href={insta}>
          <IgIcon /> @thesoftstudio17 ↗
        </Btn>
      </div>
    );
  }
  const common = { cfg, products, enquiry, add, say, show, Cards, heart };
  let content =
    route === "" ? (
      <Home />
    ) : route === "about" ? (
      <About />
    ) : route === "process" ? (
      <Process />
    ) : route === "faq" ? (
      <FAQ />
    ) : route === "contact" || route === "checkout" ? (
      <Contact cfg={cfg} checkout={route === "checkout"} />
    ) : route === "customize" ? (
      <Designer {...common} />
    ) : route === "gifts" ? (
      <Finder {...common} />
    ) : ["collection", "gallery"].includes(route) ? (
      <>
        <Catalogue {...common} gallery={route === "gallery"} />
        {route === "gallery" && <Social />}
      </>
    ) : route === "wishlist" ? (
      <section>
        <Title title="My Wishlist" />
        <Cards list={products.filter((x) => wish.includes(x.id))} />
        {wish.length > 0 && (
          <div className="center">
            <Btn
              onClick={() => {
                save([
                  ...bag,
                  ...products
                    .filter((x) => wish.includes(x.id))
                    .map((x) => ({ id: x.id, qty: 1, design: "" })),
                ]);
                say("Added to your basket");
              }}
            >
              Add favourites to basket
            </Btn>
          </div>
        )}
      </section>
    ) : route === "basket" ? (
      <Basket {...common} bag={bag} save={save} />
    ) : p ? (
      <Product {...common} p={p} />
    ) : Object.hasOwn(policies, route) ? (
      <section className="narrow">
        <Title title={labels[route]} />
        <p>{policies[route]}</p>
        {route === "terms" && <>
          <OrderNotice full />
          <h3>Changes and cancellations</h3>
          <p>Message The Soft Studio on WhatsApp or by email with your order details as soon as possible. Changes depend on how much work has already been completed.</p>
          <h3>Reference photos</h3>
          <p>Only share images you have permission to use.</p>
        </>}
        <Btn href="?page=contact">Contact the artist</Btn>
      </section>
    ) : (
      <section className="center">
        <img width="100" src="./p1.webp" alt="Bunny" />
        <h2>{ready ? "We lost this thread." : "Finding your design…"}</h2>
        <Btn href="?page=">Back home</Btn>
      </section>
    );
  const current = popup?.list[popup.i];
  return (
    <>
      <header className={small ? "small" : ""}>
        <Logo />
        <nav className={menu ? "open" : ""}>
          {Object.entries(nav).map(([url, name]) => (
            <a
              key={url}
              href={"?page=" + url}
              className={route === url ? "active" : ""}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="tools">
          <a className="icon" aria-label="Wishlist" href="?page=wishlist">
            <Heart />
            {wish.length > 0 && <sup>{wish.length}</sup>}
          </a>
          <Ig />
          <a className="icon" aria-label="Enquiry basket" href="?page=basket">
            <ShoppingBag />
            {bag.length > 0 && <sup>{bag.length}</sup>}
          </a>
          <Btn href={cfg.phone ? "https://wa.me/" + cfg.phone : "?page=contact"}>
            <MessageCircle />
            {cfg.phone ? "Order on WhatsApp" : "Get in Touch"}
          </Btn>
          <button
            aria-label="Toggle menu"
            className="icon menu"
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>{content}</main>
      <footer>
        <div>
          <Logo />
          <p>Handmade with Love, One Stitch at a Time.</p>
          <a href={insta}>@thesoftstudio17 ↗</a><Channels cfg={cfg}/>
        </div>
        {[
          ["Explore", "", "collection", "customize", "about", "gallery"],
          ["Customer Care", "contact", "faq", "process", "gifts", "care"],
          ["Information", "shipping", "custom-orders", "privacy", "terms"],
        ].map(([title, ...items]) => (
          <div key={title}>
            <h3>{title}</h3>
            {items.map((k) => (
              <a key={k} href={"?page=" + k}>
                {labels[k]}
              </a>
            ))}
          </div>
        ))}
        <small>
          © {new Date().getFullYear()} The Soft Studio. All rights reserved.
        </small>
        <div className="script">Thank you for supporting handmade dreams.</div>
        <a href="#" className="text">
          Back to top ↑
        </a>
      </footer>
      {cfg.phone && (
        <a
          className="float icon"
          href={"https://wa.me/" + cfg.phone}
          title="Let’s talk about your idea!"
        >
          <MessageCircle />
        </a>
      )}
      {msg && <aside role="status">{msg}</aside>}
      {current && (
        <Modal close={() => show(null)}>
          <img className="zoom" src={current.image} alt={current.name} />
          <div className="row between">
            <button
              aria-label="Previous"
              onClick={() =>
                show({
                  ...popup,
                  i: (popup.i + popup.list.length - 1) % popup.list.length,
                })
              }
            >
              <ArrowLeft />
            </button>
            <h3>{current.name}</h3>
            <button
              aria-label="Next"
              onClick={() =>
                show({ ...popup, i: (popup.i + 1) % popup.list.length })
              }
            >
              <ArrowRight />
            </button>
          </div>
          <p>{current.description}</p>
          <Btn href={link(current)}>View details</Btn>
        </Modal>
      )}
    </>
  );
}
function IgIcon() {
  return <Heart size={18} />;
}
function Catalogue({ products, Cards, gallery }) {
  const [f, set] = state({});
  useEffect(
    () =>
      set({
        Category: new URLSearchParams(location.search).get("category") || "",
      }),
    [],
  );
  const pick = (name, choices) => (
    <Field
      name={name}
      choices={["All", ...choices]}
      value={f[name] || "All"}
      onChange={(v) => set({ ...f, [name]: v === "All" ? "" : v })}
    />
  );
  const opts = (k) => [...new Set(products.map((p) => p[k]).filter(Boolean))];
  const list = products.filter(
    (x) =>
      [x.name, x.category, x.description]
        .join(" ")
        .toLowerCase()
        .includes((f.q || "").toLowerCase()) &&
      ["Category", "Colour", "Size", "Occasion", "Availability"].every(
        (k) => !f[k] || x[k.toLowerCase()] === f[k],
      ) &&
      (!f.max || (x.price && +x.price <= +f.max)) &&
      (!f.Customizable || x.custom === (f.Customizable === "Yes")),
  );
  if (f.Sort === "Newest") list.reverse();
  if (f.Sort === "Alphabetical")
    list.sort((a, b) => a.name.localeCompare(b.name));
  if (f.Sort?.includes("Price"))
    list.sort((a, b) =>
      a.price && b.price
        ? (a.price - b.price) * (f.Sort === "Price ↑" ? 1 : -1)
        : Number(!!b.price) - Number(!!a.price),
    );
  return (
    <section>
      <Title
        title={gallery ? "My Little World of Crochet" : "Made With Love"}
        note={
          products.some((x) => x.sample)
            ? "Sample designs are inspiration only. Please enquire to confirm availability."
            : "Every stitch tells a little story."
        }
      />
      <div className="filters">
        <Field
          name="Search"
          value={f.q || ""}
          placeholder="Find a little something…"
          onChange={(q) => set({ ...f, q })}
        />
        {pick("Category", opts("category"))}
        {!gallery &&
          pick("Sort", ["Newest", "Alphabetical", "Price ↑", "Price ↓"])}
        <button className="text" onClick={() => set({})}>
          Clear filters
        </button>
      </div>
      {!gallery && (
        <details>
          <summary>More filters</summary>
          <div className="filters">
            {pick("Colour", opts("colour"))}
            {pick("Customizable", ["Yes", "No"])}
            {pick("Availability", opts("availability"))}
            {["size", "occasion"].map((k) =>
              opts(k).length ? (
                <div key={k}>
                  {pick(k[0].toUpperCase() + k.slice(1), opts(k))}
                </div>
              ) : null,
            )}
            <Field
              type="number"
              min="1"
              name="Max price (₹)"
              value={f.max || ""}
              onChange={(max) => set({ ...f, max })}
            />
          </div>
        </details>
      )}
      <Cards list={list} gallery={gallery} />
    </section>
  );
}
function Product({ products, p, heart, add, show, enquiry, Cards, say, cfg }) {
  const [name, set] = state(""),
    [qty, count] = state(1);
  const info = name ? "Personalization: " + name : "";
  return (
    <section>
      <a className="text" href="?page=collection">
        ← Collection / {p.category}
      </a>
      <div className="split">
        <button
          onClick={() => show({ list: products, i: products.indexOf(p) })}
        >
          <img className="art" src={p.image} alt={p.name} />
          Enlarge photo
        </button>
        <div>
          <div className="row">
            {heart(p)}
            {p.sample
              ? "Sample design · Availability to be confirmed"
              : p.availability}
          </div>
          <h2>{p.name}</h2>
          <h3>{price(p)}</h3>
          <p>{p.description}</p>
          <p>
            {p.colour} {p.size} {p.details}
          </p>
          <div className="row">
            {p.custom && (
              <Field
                name="Name or initials"
                value={name}
                onChange={set}
                maxLength={40}
              />
            )}
            <Qty qty={qty} count={count} />
          </div>
          <div className="row actions">
            <Btn
              href={enquiry(p.name + " × " + qty + " " + info + "\n" + link(p))}
            >
              Enquire now
            </Btn>
            {p.custom && (
              <Btn light href={"?page=customize&id=" + p.id}>
                Customize this
              </Btn>
            )}
            <button className="text" onClick={() => add(p, info, qty)}>
              + Add to basket
            </button>
            <button
              className="text"
              onClick={() =>
                navigator.clipboard
                  .writeText(location.href)
                  .then(() => say("Link copied"))
                  .catch(() => say("Copy this page address to share"))
              }
            >
              Copy link
            </button>
          </div>
          {p.custom&&<Direct cfg={cfg} p={p} say={say} brief={"Quantity: "+qty+" "+info}/>}
          <details>
            <summary>Made just for you</summary>
            <p>
              Small stitch variations make each handmade piece individual.
              Confirm yarn, dimensions, care, creation time and delivery with
              the artist.
            </p>
          </details>
        </div>
      </div>
      <Title title="You may also like" />
      <Cards list={products.filter((x) => x.id !== p.id).slice(0, 4)} />
    </section>
  );
}
function Qty({ qty, count, inCart = false }) {
  return (
    <div>
      <small>Quantity</small>
      <div className="row qty">
        <button
          aria-label="Decrease"
          disabled={!inCart && qty <= 1}
          title={inCart && qty === 1 ? "Remove item" : "Decrease quantity"}
          onClick={() => count(qty - 1)}
        >
          <Minus />
        </button>
        {qty}
        <button
          aria-label="Increase"
          onClick={() => count(Math.min(99, qty + 1))}
        >
          <Plus />
        </button>
      </div>
    </div>
  );
}
function Basket({ products, bag, save, enquiry, say }) {
  const text = bag
    .map(
      (b) =>
        (products.find((p) => p.id === b.id)?.name || b.id) +
        " × " +
        b.qty +
        "\n" +
        b.design,
    )
    .join("\n");
  return (
    <section className="narrow">
      <Title
        title="Enquiry Basket"
        note="Compare your ideas here before requesting a quote."
      />
      {bag.map((b, i) => {
        let p = products.find((p) => p.id === b.id);
        return (
          <div className="row item" key={i}>
            {p && <img width="110" src={p.image} alt={p.name} />}
            <div>
              <h3>{p?.name || "Archived design"}</h3>
              <pre>{b.design}</pre>
            </div>
            <Qty
              inCart qty={b.qty}
              count={(qty) =>
                qty <= 0 ? save(bag.filter((_, j) => j !== i)) : save(bag.map((a, j) => (i === j ? { ...a, qty } : a)))
              }
            />
            <button
              className="text"
              onClick={() => save(bag.filter((_, j) => i !== j))}
            >
              Remove
            </button>
          </div>
        );
      })}
      {bag.length ? (
        <div className="row">
          <Btn href={enquiry(text)}>Proceed to checkout</Btn>
          <button
            className="text"
            onClick={() =>
              navigator.clipboard
                .writeText(text)
                .then(() => say("Selection copied"))
            }
          >
            Copy selection
          </button>
        </div>
      ) : (
        <div className="center">
          <Btn href="?page=collection">Explore My Collection</Btn>
        </div>
      )}
    </section>
  );
}
function Finder({ products, Cards, enquiry }) {
  const fields = {
    "Shopping for": [
      "Myself",
      "Friend",
      "Partner",
      "Child",
      "Parent",
      "Family",
      "Someone special",
    ],
    Occasion: [
      "Birthday",
      "Anniversary",
      "Celebration",
      "Thank you",
      "Just because",
      "Other",
    ],
    Budget: [
      "Flexible",
      "Under ₹300",
      "₹300–500",
      "₹500–1,000",
      "₹1,000–2,000",
      "Above ₹2,000",
    ],
    Style: [
      "Cute animals",
      "Flowers",
      "Minimal",
      "Colourful",
      "Personalized",
      "Romantic",
    ],
  };
  const [f, set] = state({});
  const i = fields.Budget.indexOf(f.Budget);
  const list = products
    .filter(
      (x) =>
        (i < 1 ||
          (x.price &&
            +x.price >= [0, 0, 300, 500, 1000, 2001][i] &&
            +x.price <= [0, 299, 500, 1000, 2000, Infinity][i])) &&
        (!x.occasion || x.occasion === f.Occasion) &&
        (!f.Style ||
          [
            x.category === "Animals",
            x.category === "Flowers",
            ["Bags", "Home décor"].includes(x.category),
            true,
            x.custom,
            ["Flowers", "Home décor"].includes(x.category),
          ][fields.Style.indexOf(f.Style)]),
    )
    .sort(
      (a, b) =>
        Number(
          b.category ===
            (f["Shopping for"] === "Partner" ? "Flowers" : "Animals"),
        ) -
        Number(
          a.category ===
            (f["Shopping for"] === "Partner" ? "Flowers" : "Animals"),
        ),
    );
  return (
    <section>
      <Title title="Find Their Perfect Little Gift" />
      <div className="filters">
        {Object.entries(fields).map(([k, v]) => (
          <Field
            key={k}
            name={k}
            choices={["", ...v]}
            value={f[k] || ""}
            onChange={(x) => set({ ...f, [k]: x })}
          />
        ))}
      </div>
      {list.length ? (
        <Cards list={list.slice(0, 4)} />
      ) : (
        <p>
          No matching confirmed prices or styles yet. Ask for a custom quote.
        </p>
      )}
      <Btn href={"?page=contact#" + encodeURIComponent(Object.values(f).join(" · "))}>Discuss my gift</Btn>
    </section>
  );
}
function Direct({cfg,p,brief,say}){
 const message=["Hi The Soft Studio! I’d like to customize "+p.name+".",brief,"Please confirm the price, available colours and making time.",typeof window==='undefined'?'':new URL(link(p),location.href).href].filter(Boolean).join("\n")
 const [mounted,mount]=state(false)
 useEffect(()=>mount(true),[])
 const body=encodeURIComponent(mounted?message:"Hi The Soft Studio! I’d like to customize "+p.name)
 return <div className="reach">
 <strong>Message me about {p.name}</strong>
 <div className="row">
 {cfg.phone&&<Btn href={"https://wa.me/"+cfg.phone+"?text="+body} target="_blank" rel="noopener noreferrer"><MessageCircle/>WhatsApp</Btn>}
 <Btn light href="https://ig.me/m/thesoftstudio17" target="_blank" rel="noopener noreferrer" >Instagram DM ↗</Btn>
 {cfg.email&&<a className="text" href={"mailto:"+cfg.email+"?subject="+encodeURIComponent("Custom order · "+p.name)+"&body="+body}><Mail size={17}/> Email</a>}
 </div>
 <small>WhatsApp opens a draft. For Instagram, <button className="text" onClick={()=>navigator.clipboard?navigator.clipboard.writeText(message).then(()=>say('Design copied')).catch(()=>window.prompt("Copy your message",message)):window.prompt("Copy your message",message)}>copy your design</button> and paste it into a DM to <a className="text" href={insta} target="_blank" rel="noreferrer">@thesoftstudio17</a>.</small>
 </div>
}
function Picker({opts,p,pick}){
 const [category,filter]=state("All")
 const list=opts.filter(x=>category==="All"||x.category===category)
 return <div className="picker">
 <div className="types">{["All",...new Set(opts.map(x=>x.category))].map(c=><button key={c} aria-pressed={category===c} onClick={()=>filter(c)}>{c}</button>)}</div>
 <div className="tiles">{list.map(x=><button key={x.id} aria-pressed={x.id===p.id} onClick={()=>pick(x.id)}><img src={x.image} alt="" loading="lazy"/><span>{x.name}</span></button>)}</div>
 </div>
}
function Designer({ products, add, enquiry, cfg, say }) {
  let opts = products.filter((p) => p.custom);
  const [id, choose] = state(""),
    [step, go] = state(0),
    [history, change] = state([]);
  useEffect(
    () => choose(new URLSearchParams(location.search).get("id") || ""),
    [],
  );
  let p = opts.find((x) => x.id === id) || opts[0];
  if (!p) return <Contact cfg={cfg} />;
  let d = history.at(-1) || {
    Body: p.colour || "As pictured",
    Trim: "As pictured",
    Size: "Discuss with artist",
    Accessory: p.model === "0" ? "Scarf" : p.model === "1" ? "Bow" : "None",
    Quantity: 1,
  };
  function patch(k, v) {
    change([...history, { ...d, [k]: v }]);
  }
  let summary = Object.entries(d)
    .filter(([k, v]) => v && k !== "Quantity")
    .map(([k, v]) => k + ": " + v)
    .join("\n");
  const field = (k, choices) => (
    <Field
      key={k}
      name={k}
      choices={choices}
      value={d[k] || ""}
      onChange={(v) => patch(k, v)}
      maxLength={200}
    />
  );
  const steps = [
    "Choose your creation",
    "Choose yarn colours",
    "Choose a size",
    "Add accessories",
    "Make it personal",
    "Choose an occasion",
    "Delivery preferences",
    "Review your design",
  ];
  return (
    <section>
      <Title
        title="Let’s Create Something Together"
        note="Choose a photo and message me on WhatsApp or Instagram. Add colours, sizing and a personal note if you like."
      />
      <div className="split designer">
        <div className="designPhoto"><img src={p.image} alt={p.name}/><h3>{p.name}</h3><small>{p.sample?"Sample design · ":""}Reference photo · Colours and details are confirmed by message.</small></div>
        <div>
          <small>
            Step {step + 1} of 8 · {p.name}
          </small>
          <Direct cfg={cfg} p={p} say={say} brief={"Quantity: "+d.Quantity+"\n"+summary}/><progress value={step + 1} max="8" />
          <h3>{steps[step]}</h3>
          {
            [
              <>
                <Picker opts={opts} p={p} pick={id=>{choose(id);change([])}}/>
              </>,
              <>
                {["Body", "Trim"].map((k) => (
                  <div key={k}>
                    <p>
                      {k==="Body"?"Main colour":"Accent colour"} · {d[k]}
                    </p>
                    <div className="row colours">
                      {Object.entries(palette).map(([n, color]) => (
                        <button
                          key={n}
                          title={n}
                          aria-label={k + " " + n}
                          style={{ background: color }}
                          className={d[k] === n ? "chosen" : ""}
                          onClick={() => patch(k, n)}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                {field("Other shade")}
              </>,
              <>
                {field("Size", ["Discuss with artist", "Mini", "Small", "Medium", "Large", "Custom"])}
                {d.Size === "Custom" && field("Measurements")}
                <Qty qty={d.Quantity} count={(v) => patch("Quantity", v)} />
              </>,
              <>
                {field(
                  "Accessory",
                  p.model
                    ? ["None", "Bow", "Scarf", "Hat"]
                    : ["None", "Ribbon", "Gift card"],
                )}
                {field("Gift packaging request")}
              </>,
              <>
                {field("Name or initials")}
                {field("Gift message")}
                {field("Special instructions")}
                <p>You can select a reference on the enquiry form.</p>
              </>,
              field("Occasion", [
                "",
                "Birthday",
                "Anniversary",
                "Valentine’s Day",
                "Friendship Day",
                "Baby shower",
                "Wedding",
                "Graduation",
                "Festival",
                "Personal collection",
                "Other",
              ]),
              <>
                {field("City")}
                {field("Postal code")}
                {field("Budget (₹)")}
                <Field
                  name="Preferred date"
                  type="date"
                  value={d.Date || ""}
                  onChange={(v) => patch("Date", v)}
                />
              </>,
              <>
                <pre>
                  {summary}
                  {"\n"}Quantity: {d.Quantity}
                </pre>
                <p>
                  Your design preview is illustrative. Final colours, details,
                  pricing and delivery will be confirmed with the artist before
                  production.
                </p>
                <Btn
                  href={enquiry(
                    p.name +
                      " × " +
                      d.Quantity +
                      "\n" +
                      summary +
                      "\n" +
                      link(p),
                  )}
                >
                  Review at checkout
                </Btn>
              </>,
            ][step]
          }
          <div className="row actions">
            {step > 0 && (
              <Btn light onClick={() => go(step - 1)}>
                Back
              </Btn>
            )}
            {step < 7 && (
              <Btn onClick={() => go(step + 1)}>
                Next <ArrowRight />
              </Btn>
            )}
          </div>
          <div className="row">
            <button
              className="text"
              onClick={() => {
                add(p, summary, d.Quantity);
                location.href = "?page=basket";
              }}
            >
              Save design to basket
            </button>
            {history.length > 0 && (
              <button onClick={() => change(history.slice(0, -1))}>Undo</button>
            )}
            <button
              onClick={() => {
                go(0);
                change([]);
              }}
            >
              Reset
            </button>
          </div>
          {step === 7 &&
            steps.slice(0, 7).map((v, i) => (
              <button key={i} className="edit" onClick={() => go(i)}>
                Edit · {v}
              </button>
            ))}
        </div>
      </div>
    </section>
  );
}
function Contact({ cfg, checkout = false }) {
  const [f, set] = state({}),
    [status, tell] = state(""),
    [photo, select] = state(""),
    [busy, wait] = state(false);
  useEffect(() => {
    let idea = new URLSearchParams(location.search).get("idea") || "";
    if (location.hash) {try {idea=decodeURIComponent(location.hash.slice(1))} catch {idea=""}}
    if (location.hash === "#brief") {
      idea = sessionStorage.getItem("brief") || "";
      sessionStorage.removeItem("brief");
    }
    set({ Message: idea });
  }, []);
  const field = (k, props = {}) => (
    <Field
      name={k}
      value={f[k] || ""}
      onChange={(v) => set({ ...f, [k]: v })}
      maxLength={100}
      {...props}
    />
  );
  const message =
    "Hello The Soft Studio!\n" +
    Object.entries(f)
      .filter(([k, v]) => v)
      .map(([k, v]) => k + ": " + v)
      .join("\n") +
    "\nPlease confirm price, availability and estimated delivery time. Thank you!";
  const encoded = encodeURIComponent(message);
  return (
    <section className="narrow">
      <Title
        title={checkout ? "Checkout" : "Let’s Make Something Lovely"}
        note={checkout ? "Review your request before sending it. No payment is taken here." : "Tell me about your idea, or simply say hello."}
      />
      <div className="center">
        <a className="text" href={insta}>
          Instagram · @thesoftstudio17 ↗
        </a><Channels cfg={cfg}/>
      </div>
      <form onSubmit={e=>e.preventDefault()}>
        <div className="pair">
          {field("Name", { required: true })}
          {field("Email", { type: "email", required: true })}
          {field("WhatsApp", { type: "tel", pattern: "[+0-9 ]{7,20}" })}
          {field("Enquiry", {
            choices: [
              "",
              "Product enquiry",
              "Custom order",
              "Gift recommendation",
              "Bulk order",
              "Collaboration",
              "General question",
            ],
          })}
          {field("Budget (₹)", { type: "number", min: 0 })}
          {field("Preferred date", { type: "date" })}
        </div>
        {field("Message", {
          rows: 6,
          maxLength: 4600,
          required: true,
          minLength: 3,
        })}
        <input hidden name="company" tabIndex={-1} />
        <label>
          Reference image · local preview only
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              let file = e.target.files[0];
              if (!file) return;
              if (
                file.size > 5000000 ||
                !["image/png", "image/webp", "image/jpeg"].includes(file.type)
              ) {
                e.target.value = "";
                select("");
                return tell("Use a JPG, PNG or WebP under 5 MB.");
              }
              select(URL.createObjectURL(file));
              tell("");
            }}
          />
        </label>
        {photo && <img width="130" alt="Local reference" src={photo} />}
        <small>
          Attach the image manually in your chat or email. It won’t be uploaded
          with this form.
        </small>
        {checkout && <OrderNotice />}
        <p>Review your draft in WhatsApp or your email app, then tap Send. This portfolio does not store or send messages.</p>
        <div className="row">
          {cfg.phone && (
            <Btn light href={"https://wa.me/" + cfg.phone + "?text=" + encoded}>
              Review on WhatsApp
            </Btn>
          )}
          {cfg.email && (
            <Btn
              light
              href={
                "mailto:" +
                cfg.email +
                "?subject=Crochet%20enquiry&body=" +
                encoded
              }
            >
              Open email draft
            </Btn>
          )}
        </div>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
function Channels({cfg}){return <div className="channels">{cfg.phone&&<a href={"https://wa.me/"+cfg.phone} target="_blank" rel="noreferrer">WhatsApp · +{cfg.phone}</a>}{cfg.email&&<a href={"mailto:"+cfg.email}>{cfg.email}</a>}</div>}

import {createRoot} from 'react-dom/client'
const route=new URLSearchParams(location.search).get('page')||''
const title=defaults.products.find(p=>link(p)==="?page="+route)?.name||labels[route]
if(route&&typeof title==="string")document.title=title+" | The Soft Studio"
createRoot(document.getElementById("root")).render(<Studio route={route}/>)
