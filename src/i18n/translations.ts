export type Lang = "hu" | "en";

type Dict = {
  nav: { services: string; transfer: string; lounge: string; prices: string; booking: string; bookNow: string };
  hero: { eyebrow: string; headline: string; lead: string; ctaPrimary: string; ctaSecondary: string; ctaPrices: string; scroll: string };
  marquee: string[];
  about: { eyebrow: string; title: string; titleAccent: string; titleEnd: string; paragraphs: string[]; pricesLink: string };
  highlights: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  services: { eyebrow: string; title: string; bookCta: string; list: { name: string; items: { label: string; body: string }[] }[] };
  transfer: { eyebrow: string; title: string; lead: string; tagline: string; body: string; blocks: { h: string; p: string }[]; footer: { bold: string; text: string } };
  lounge: { eyebrow: string; title: string; sub: string; tiles: { alt: string }[]; features: { h: string; p: string }[] };
  prices: {
    eyebrow: string; title: string;
    table1: { title: string; headers: string[]; rows: string[][]; vat: string; surchargesLabel: string; surcharges: string[]; surchargesNote: string };
    table2: { title: string; headers: string[]; rows: string[][]; note: string };
  };
  booking: {
    eyebrow: string; title: string;
    package: string; packageOptions: string[];
    transfer: string; transferOptions: string[];
    from: string; to: string; addressPh: string; pax: string;
    flight: string; flightPh: string; luggage: string; luggagePh: string;
    date: string; hour: string; minute: string; customerInfo: string;
    name: string; address: string; phone: string; email: string;
    billingName: string; billingAddress: string; taxId: string; coupon: string;
    payment: string; paymentOptions: string[]; captcha: string; submit: string;
  };
  footer: { tagline: string; nav: string; follow: string; rights: string; made: string };
};

export type { Dict };

export const translations: Record<Lang, Dict> = {
  hu: {
    nav: {
      services: "Szolgáltatások",
      transfer: "VIP Transzfer",
      lounge: "VIP Lounge",
      prices: "Árak",
      booking: "Foglalás",
      bookNow: "Foglalás",
    },
    hero: {
      eyebrow: "Budapest Welcome",
      headline: "VIP REPTÉRI SZOLGÁLTATÁS",
      lead: "Prémium szolgáltatásainkat azoknak az utasainknak ajánljuk, akik a teljes utazás során a maximális kényelmet szeretnék biztosítani önmaguk, családjuk és partnereik számára.",
      ctaPrimary: "FELFEDEZÉS!",
      ctaSecondary: "Foglalás",
      ctaPrices: "Áraink",
      scroll: "Görgessen",
    },
    marquee: ["FAST TRACK", "VIP LOUNGE", "HOSTESS-KÍSÉRET", "VIP TRANSZFER", "BUSINESS BOX", "PRÉMIUM ÉLMÉNY"],
    about: {
      contentTitle: "Szolgáltatásaink előnyei",
      eyebrow: "Bevezetés",
      title: "Maximális kényelem",
      titleAccent: "az utazás",
      titleEnd: "teljes ívén.",
      paragraphs: [
        "A repülőút egyes fázisai okozhatnak nem várt nehézséget, ám ez nem azt jelenti, hogy ne lehetne őket kiküszöbölni. A szolgáltatás igénybe vétele rövidíti a sorban állás idejét, és a kényelmes várakozáshoz nyújt ideális helyszínt, adott esetben a nehéz csomagok mozgatását is elvégzik önök helyett. Miért ne lehetne megfizethető áron a még teljesebb pihenés és nyugalom érzéséhez jutni?",
        "Üzletemberként fontos lehet a várakozás alatti kényelmes és professzionális munkavégzés. Feladataikban segítséget nyújt a reptéri lounge váró business felszerelése. A VIP loungeban korlátlan WI-FI hozzáférés mellett hatékonyan intézhetik az ügyeiket: komplett irodai eszköztár támogatja ebben ügyfeleinket (fénymásoló, fax, számítógépek).",
        "Magánemberként az utazás első lépéseitől átélhetjük a kikapcsolódás, a valódi pihenés kezdetének az élményét. A magasabb figyelem, a teljeskörű VIP érzés megtapasztalása mindenki számára megadja az utazás alaphangulatát. Induló és érkező ügyfeleink válláról levesszük, akár a reptéri tájékozódás gondját, akár a poggyászuk feladását kísérő sorban állást, a repülőhöz vezető transzfer útjukon, pedig kényelmes külön busz gondoskodik a kényelmükről.",
        "A szolgáltatások mind a business, mind a turista osztályon utazók számára elérhetőek, egyéni választástól függően. A szolgáltatás csomagok családi konstrukciókban is elérhetőek.",
      ],
      pricesLink: "ÁRAINK",
    },
    highlights: {
      eyebrow: "Kiemelt",
      title: "A prémium élmény pillérei",
      items: [
        { title: "Fast Track", body: "A reptéri biztonsági ellenőrzés gyorsító kapujának használatára jogosít fel." },
        { title: "VIP Lounge", body: "A lounge teljeskörű használata a 2A és 2B terminálon lévő Lounge-ban." },
        { title: "Hostess-kíséret", body: "Mind az érkező, mind az induló utasok részére a repülőtér területén." },
        { title: "VIP Transzfer", body: "Élvezze a kiemelt figyelmet, a legmagasabb kényelmet és a teljes odafigyelést már az utazás első pillanatától kezdve!" },
      ],
    },
    services: {
      eyebrow: "Csomagjaink",
      title: "Szolgáltatások",
      bookCta: "FOGLALÁS →",
      list: [
        {
          name: "Induló Travelling",
          items: [
            { label: "Fast Track", body: "Az utasok jogosultak a biztonsági ellenőrzésen a gyorsító sávot használni. Fontos, hogy ez nem jelenti azt, hogy az ellenőrzés ne lenne alapos. A szolgáltatás akkor előnyös, ha csúcsidőben nem szeretnénk hosszú sorok végén várni és állni. Így hamarabb túlesnek az ellenőrzésen." },
            { label: "VIP Lounge", body: "Teljeskörű használata a 2A és 2B terminálon lévő Lounge-ban." },
          ],
        },
        {
          name: "Induló Business",
          items: [
            { label: "Utas Fogadás", body: "Utas fogadás Budapest Liszt Ferenc Nemzetközi Repülőtér 2A vagy 2B terminálján." },
            { label: "Hostess-kíséret", body: "Hostess-kíséret mind az érkező mind az induló utasok részére a repülőtér területén." },
            { label: "Jegy & Poggyászkezelés", body: "Teljes körű segítség az utazási dokumentumok és poggyász kezelésében." },
            { label: "Fast Track", body: "Az utasok jogosultak a biztonsági ellenőrzésen a gyorsító sávot használni. Fontos, hogy ez nem jelenti azt, hogy az ellenőrzés ne lenne alapos." },
            { label: "VIP Transzfer", body: "VIP transzfer a terminál és a repülőgép között – a gyors, pontos és kényelmes kiérkezés érdekében." },
          ],
        },
        {
          name: "Induló All in",
          items: [
            { label: "Utas Fogadás", body: "Utas fogadás Budapest Liszt Ferenc Nemzetközi Repülőtér 2A vagy 2B terminálján." },
            { label: "Hostess-kíséret", body: "Hostess-kíséret mind az érkező mind az induló utasok részére a repülőtér területén." },
            { label: "Jegy & Poggyászkezelés", body: "Teljes körű segítség az utazási dokumentumok és poggyász kezelésében." },
            { label: "Fast Track", body: "Az utasok jogosultak a biztonsági ellenőrzésen a gyorsító sávot használni." },
            { label: "VIP Transzfer", body: "VIP transzfer a terminál és a repülőgép között." },
            { label: "VIP Lounge", body: "VIP Lounge teljeskörű használata a 2A és 2B terminálon lévő Lounge-ban." },
          ],
        },
        {
          name: "Érkezés",
          items: [
            { label: "Utas Fogadás", body: "Utas fogadás Budapest Liszt Ferenc Nemzetközi Repülőtér 2A vagy 2B terminálján." },
            { label: "Hostess-kíséret", body: "VIP Lounge teljeskörű használata a 2A és 2B terminálon lévő Lounge-ban." },
            { label: "VIP Transzfer", body: "VIP transzfer a terminál és a repülőgép között – a gyors, pontos és kényelmes kiérkezés érdekében." },
            { label: "Poggyászkezelés & átszállási asszisztencia", body: "Teljes körű segítség poggyászkezelésben és átszállásban." },
          ],
        },
      ],
    },
    transfer: {
      eyebrow: "Prémium kiegészítő",
      title: "VIP transzfer szolgáltatás",
      lead: "Utazzon a reptérre is stílusosan és kényelemben!",
      tagline: "Élvezze a kiemelt figyelmet, a legmagasabb kényelmet és a teljes odafigyelést már az utazás első pillanatától kezdve!",
      body: "A Budapest Welcome VIP reptéri szolgáltatását kiegészítve most már prémium transzfert is igényelhet, amely pontos, megbízható és a legmagasabb színvonalú.",
      blocks: [
        { h: "Induljon akár otthonról vagy a szállodájából", p: "Budapest bármely pontjáról elvisszük Önt a Liszt Ferenc Nemzetközi Repülőtérre." },
        { h: "Reptéri fogadtatás", p: "Hoszteszeink a terminálon fogadják Önt, és kényelmesen elkísérik a beszállókapuhoz, így Ön maximálisan kipihenten és stresszmentesen kezdheti meg utazását." },
        { h: "Érkezés Budapestre", p: "A repülőtéri szolgáltatások után hoszteszeink a transzferhez kísérik Önt, és Budapestre bármely kívánt pontjára eljuttatják." },
      ],
      footer: {
        bold: "Szolgáltatásunk üzleti utazóknak és turistáknak egyaránt ideális:",
        text: "Célunk, hogy a legmagasabb színvonalú élményt nyújtsuk Önnek, legyen szó akár üzleti útról, akár pihenésről.",
      },
    },
    lounge: {
      eyebrow: "A nyugalom helye",
      title: "VIP Lounge",
      sub: "A 2A és 2B Terminálon is rendelkezésre áll a szolgáltatást igénylő utasok részére.",
      tiles: [
        { alt: "Kényelem" },
        { alt: "Bar" },
      ],
      features: [
        { h: "Business Box", p: "Fénymásoló, ingyenes internet, fax fogadási lehetőség." },
        { h: "All Inclusive Önkiszolgáló Bár", p: "Frissítők, kávé, tea, alkoholos italok, minibüfé." },
        { h: "Sajtótermékek", p: "Magyar és idegennyelvű napilapok, magazinok." },
        { h: "Járatinformációs monitorok", p: "Menetrendi tájékoztatás és kényelmes várakozási lehetőség." },
        { h: "Televízió", p: "Változó műsor, híradó." },
        { h: "Kényelmes várakozás", p: "Privát atmoszféra a 2A és 2B terminálon egyaránt." },
      ],
    },
    prices: {
      eyebrow: "Tarifák",
      title: "Szolgáltatás Árak",
      table1: {
        title: "Induló szolgáltatások",
        headers: ["", "1 fő", "2–4 fő", "5–9 fő", "Gyermek"],
        rows: [
          ["Travelling", "25 500 Ft/fő", "25 500 Ft/fő", "24 000 Ft/fő", "18 000 Ft/fő"],
          ["Business", "40 500 Ft/fő", "34 500 Ft/fő", "30 000 Ft/fő", "24 000 Ft/fő"],
          ["All In", "64 500 Ft/fő", "57 500 Ft/fő", "51 000 Ft/fő", "42 000 Ft/fő"],
          ["Érkező szolgáltatás", "40 500 Ft/fő", "34 500 Ft/fő", "30 000 Ft/fő", "24 000 Ft/fő"],
        ],
        vat: "Az áraink a 27% áfát tartalmazzák!",
        surchargesLabel: "Felárak:",
        surcharges: [
          "1 munkanapon belüli szolgáltatás rendelés felára: 25%",
          "Nyitvatartási időn kívüli (este 22:00–reggel 04:00 közötti) szolgáltatás felára 50%",
        ],
        surchargesNote: "A felárak összeadódhatnak és a szolgáltatás minden esetben külön visszaigazolás alapján elérhető.",
      },
      table2: {
        title: "Szolgáltatás árak transzferrel",
        headers: ["Transzfer árlista", "1 fő", "2–4 fő", "5 fő+", "Gyermek"],
        rows: [
          ["Travelling", "61 500 Ft", "43 500 Ft", "42 500 Ft", "36 500 Ft"],
          ["Business", "76 500 Ft", "52 500 Ft", "48 500 Ft", "42 500 Ft"],
          ["All In", "99 800 Ft", "75 000 Ft", "69 500 Ft", "60 500 Ft"],
          ["Érkező szolgáltatás", "82 000 Ft", "56 000 Ft", "51 500 Ft", "45 500 Ft"],
        ],
        note: "A fenti árak tartalmazzák a privát transzfert Budapest Liszt Ferenc Nemzetközi repülőtérre/repülőtérről egy útra Budapest közigazgatási határán belül.",
      },
    },
    booking: {
      eyebrow: "Megrendelés",
      title: "Foglalás",
      package: "Csomag *",
      packageOptions: ["Válasszon", "Induló Travelling", "Induló Business", "Induló All in", "Érkezés"],
      transfer: "Transzfer",
      transferOptions: ["Válasszon", "Kérek transzfert a reptérről", "Kérek transzfert a reptérre"],
      from: "Honnan *",
      to: "Hová *",
      addressPh: "Cím / szálloda",
      pax: "Igénylők (fő)",
      flight: "Járatszám *",
      flightPh: "pl. W6 2261",
      luggage: "Poggyász *",
      luggagePh: "pl. 2 db feladott",
      date: "Dátum *",
      hour: "Óra *",
      minute: "Perc *",
      customerInfo: "MEGRENDELŐ ADATAI",
      name: "Név *",
      address: "Cím *",
      phone: "Telefon *",
      email: "E-mail cím *",
      billingName: "Számlázási név *",
      billingAddress: "Számlázási cím *",
      taxId: "Cég adószáma",
      coupon: "Kuponkód",
      payment: "Fizetés módja *",
      paymentOptions: ["Utalás"],
      captcha: "Nem vagyok robot — reCAPTCHA",
      submit: "Megrendelés Küldése",
    },
    footer: {
      tagline: "A budapestwelcome.com üzemeltetője a B2Sky Utazási Iroda Kft.",
      nav: "Navigáció",
      follow: "Kövessen minket",
      rights: "Minden jog fenntartva.",
      made: "Made by Atlas Web Solutions ✦",
    },
  },
  en: {
    nav: {
      services: "Services",
      transfer: "VIP Transfer",
      lounge: "VIP Lounge",
      prices: "Pricing",
      booking: "Book",
      bookNow: "Book Now",
    },
    hero: {
      eyebrow: "Budapest Welcome",
      headline: "VIP AIRPORT SERVICE",
      lead: "Our premium services are designed for travelers who want maximum comfort for themselves, their families and partners throughout the entire journey.",
      ctaPrimary: "DISCOVER",
      ctaSecondary: "Book Now",
      ctaPrices: "Our Prices",
      scroll: "Scroll",
    },
    marquee: ["FAST TRACK", "VIP LOUNGE", "HOSTESS ESCORT", "VIP TRANSFER", "BUSINESS BOX", "PREMIUM EXPERIENCE"],
    about: {
      eyebrow: "Introduction",
      title: "Maximum comfort",
      titleAccent: "across every stage",
      titleEnd: "of the journey.",
      paragraphs: [
        "Certain stages of air travel can cause unexpected difficulties, but that doesn't mean they can't be eliminated. Using our service shortens queuing time and provides an ideal place for comfortable waiting; if needed, your heavy luggage is also handled for you. Why not enjoy a feeling of complete rest and tranquility at an affordable price?",
        "For business travelers, comfortable and professional work while waiting can be essential. The business amenities of our airport lounge support your tasks. In the VIP lounge, you can manage your affairs efficiently with unlimited WI-FI access and a complete office toolkit (copier, fax, computers).",
        "As a private traveler, you can experience the start of true relaxation from the first steps of your journey. The heightened attention and complete VIP experience set the tone for your travel. We take the burden off departing and arriving guests — from airport navigation to baggage drop-off queues — and a comfortable private vehicle takes care of your transfer to the aircraft.",
        "Our services are available to both business and economy class passengers, depending on your individual choice. The service packages are also available in family configurations.",
      ],
      pricesLink: "OUR PRICES",
    },
    highlights: {
      eyebrow: "Highlights",
      title: "The pillars of a premium experience",
      items: [
        { title: "Fast Track", body: "Grants the use of the fast lane at airport security screening." },
        { title: "VIP Lounge", body: "Full use of the Lounge located at Terminals 2A and 2B." },
        { title: "Hostess Escort", body: "For both arriving and departing passengers within the airport." },
        { title: "VIP Transfer", body: "Enjoy heightened attention, the highest comfort and full care from the very first moment of your journey!" },
      ],
    },
    services: {
      eyebrow: "Our Packages",
      title: "Services",
      bookCta: "BOOK →",
      list: [
        {
          name: "Departing Travelling",
          items: [
            { label: "Fast Track", body: "Passengers are entitled to use the fast lane at security screening. Note this doesn't mean the check is any less thorough. The service is beneficial when you want to avoid long queues at peak hours and clear security faster." },
            { label: "VIP Lounge", body: "Full access to the Lounge at Terminals 2A and 2B." },
          ],
        },
        {
          name: "Departing Business",
          items: [
            { label: "Passenger Reception", body: "Passenger reception at Terminal 2A or 2B of Budapest Liszt Ferenc International Airport." },
            { label: "Hostess Escort", body: "Hostess escort for both arriving and departing passengers within the airport area." },
            { label: "Ticket & Baggage Handling", body: "Full assistance with travel documents and baggage handling." },
            { label: "Fast Track", body: "Passengers are entitled to use the fast lane at security screening. This does not mean the check is less thorough." },
            { label: "VIP Transfer", body: "VIP transfer between the terminal and the aircraft — for fast, punctual and comfortable boarding." },
          ],
        },
        {
          name: "Departing All In",
          items: [
            { label: "Passenger Reception", body: "Passenger reception at Terminal 2A or 2B of Budapest Liszt Ferenc International Airport." },
            { label: "Hostess Escort", body: "Hostess escort for both arriving and departing passengers within the airport area." },
            { label: "Ticket & Baggage Handling", body: "Full assistance with travel documents and baggage handling." },
            { label: "Fast Track", body: "Passengers are entitled to use the fast lane at security screening." },
            { label: "VIP Transfer", body: "VIP transfer between the terminal and the aircraft." },
            { label: "VIP Lounge", body: "Full VIP Lounge access at Terminals 2A and 2B." },
          ],
        },
        {
          name: "Arrival",
          items: [
            { label: "Passenger Reception", body: "Passenger reception at Terminal 2A or 2B of Budapest Liszt Ferenc International Airport." },
            { label: "Hostess Escort", body: "Full VIP Lounge access at Terminals 2A and 2B." },
            { label: "VIP Transfer", body: "VIP transfer between the terminal and the aircraft — for fast, punctual and comfortable disembarkation." },
            { label: "Baggage & Transit Assistance", body: "Full assistance with baggage handling and connecting flights." },
          ],
        },
      ],
    },
    transfer: {
      eyebrow: "Premium add-on",
      title: "VIP Transfer Service",
      lead: "Travel to the airport in style and comfort too!",
      tagline: "Enjoy heightened attention, the highest comfort and full care from the very first moment of your journey!",
      body: "Complementing the Budapest Welcome VIP airport service, you can now also request a premium transfer that is punctual, reliable and of the highest standard.",
      blocks: [
        { h: "Depart from home or your hotel", p: "We pick you up from any point in Budapest and take you to Liszt Ferenc International Airport." },
        { h: "Airport reception", p: "Our hostesses meet you at the terminal and comfortably escort you to the boarding gate, so you can begin your journey fully rested and stress-free." },
        { h: "Arrival in Budapest", p: "After the airport services, our hostesses escort you to your transfer and deliver you to any desired point in Budapest." },
      ],
      footer: {
        bold: "Our service is ideal for both business travelers and tourists:",
        text: "Our goal is to provide you with the highest-quality experience, whether on a business trip or for leisure.",
      },
    },
    lounge: {
      eyebrow: "A place of calm",
      title: "VIP Lounge",
      sub: "Available at both Terminals 2A and 2B for passengers using the service.",
      tiles: [{ alt: "Comfort" }, { alt: "Bar" }],
      features: [
        { h: "Business Box", p: "Copier, free internet, fax receiving available." },
        { h: "All Inclusive Self-Service Bar", p: "Refreshments, coffee, tea, alcoholic drinks, mini-buffet." },
        { h: "Press Selection", p: "Hungarian and foreign-language newspapers and magazines." },
        { h: "Flight Information Monitors", p: "Schedule updates and a comfortable waiting environment." },
        { h: "Television", p: "Varied programming, news." },
        { h: "Comfortable Waiting", p: "Private atmosphere at both Terminals 2A and 2B." },
      ],
    },
    prices: {
      eyebrow: "Tariffs",
      title: "Service Prices",
      table1: {
        title: "Departing services",
        headers: ["", "1 pax", "2–4 pax", "5–9 pax", "Child"],
        rows: [
          ["Travelling", "25,500 HUF/pax", "25,500 HUF/pax", "24,000 HUF/pax", "18,000 HUF/pax"],
          ["Business", "40,500 HUF/pax", "34,500 HUF/pax", "30,000 HUF/pax", "24,000 HUF/pax"],
          ["All In", "64,500 HUF/pax", "57,500 HUF/pax", "51,000 HUF/pax", "42,000 HUF/pax"],
          ["Arrival service", "40,500 HUF/pax", "34,500 HUF/pax", "30,000 HUF/pax", "24,000 HUF/pax"],
        ],
        vat: "Our prices include 27% VAT!",
        surchargesLabel: "Surcharges:",
        surcharges: [
          "Service ordered within 1 business day: +25%",
          "Service outside opening hours (22:00–04:00): +50%",
        ],
        surchargesNote: "Surcharges may be cumulative and the service is always available subject to separate confirmation.",
      },
      table2: {
        title: "Service prices with transfer",
        headers: ["Transfer price list", "1 pax", "2–4 pax", "5+ pax", "Child"],
        rows: [
          ["Travelling", "61,500 HUF", "43,500 HUF", "42,500 HUF", "36,500 HUF"],
          ["Business", "76,500 HUF", "52,500 HUF", "48,500 HUF", "42,500 HUF"],
          ["All In", "99,800 HUF", "75,000 HUF", "69,500 HUF", "60,500 HUF"],
          ["Arrival service", "82,000 HUF", "56,000 HUF", "51,500 HUF", "45,500 HUF"],
        ],
        note: "The above prices include private transfer to/from Budapest Liszt Ferenc International Airport, one way, within the administrative boundary of Budapest.",
      },
    },
    booking: {
      eyebrow: "Order",
      title: "Booking",
      package: "Package *",
      packageOptions: ["Select", "Departing Travelling", "Departing Business", "Departing All In", "Arrival"],
      transfer: "Transfer",
      transferOptions: ["Select", "Transfer from the airport", "Transfer to the airport"],
      from: "From *",
      to: "To *",
      addressPh: "Address / hotel",
      pax: "Passengers",
      flight: "Flight number *",
      flightPh: "e.g. W6 2261",
      luggage: "Luggage *",
      luggagePh: "e.g. 2 checked bags",
      date: "Date *",
      hour: "Hour *",
      minute: "Minute *",
      customerInfo: "CUSTOMER DETAILS",
      name: "Name *",
      address: "Address *",
      phone: "Phone *",
      email: "E-mail *",
      billingName: "Billing name *",
      billingAddress: "Billing address *",
      taxId: "Company tax number",
      coupon: "Coupon code",
      payment: "Payment method *",
      paymentOptions: ["Bank transfer"],
      captcha: "I'm not a robot — reCAPTCHA",
      submit: "Send Order",
    },
    footer: {
      tagline: "VIP Airport Service at Budapest Liszt Ferenc International Airport.",
      nav: "Navigation",
      follow: "Follow us",
      rights: "All rights reserved.",
      made: "Made by Atlas Web Solutions ✦",
    },
  },
};
