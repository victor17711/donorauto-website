import {Metadata} from "next";

export const domain = 'https://donorauto.md';
export const locale = 'ro_MD';
export const type = 'website';
export const siteName = 'Donor Auto';
export const sizes = {
    width: 1200,
    height: 630,
}

export const seoMetaData: { [key: string]: Metadata } = {
    terms: {
        title: "Termeni și Condiții | Donor Auto",
        description: "Citește termenii și condițiile utilizării site-ului Donor Auto. Află detalii despre drepturile și responsabilitățile utilizatorilor și ale companiei noastre.",
        keywords: "termeni și condiții, Donor Auto, condiții de utilizare, termeni legali, obligații utilizatori, drepturi utilizatori, Moldova",
        openGraph: {
            locale,
            type,
            title: "Termeni și Condiții | Donor Auto",
            description: "Află termenii și condițiile care reglementează utilizarea site-ului Donor Auto. Consultă informațiile despre responsabilitățile noastre și ale utilizatorilor.",
            url: `${domain}/terms-and-conditions`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Termeni și Condiții Donor Auto",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: "Termeni și Condiții | Donor Auto",
            description: "Citește termenii și condițiile site-ului Donor Auto. Află mai multe despre drepturile și obligațiile utilizatorilor și ale companiei.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    evacuation: {
        title: "Servicii de Evacuare Auto | Donor Auto - Asistență 24/7",
        description: "Servicii profesionale de evacuare auto oferite de Donor Auto. Disponibile 24/7 în toată Moldova. Răspuns rapid, prețuri accesibile și asistență expertă pentru orice situație.",
        keywords: "evacuare auto, tractări auto, servicii evacuare auto Moldova, tractări non-stop, Donor Auto Moldova, recuperare vehicule, tractări de urgență Moldova",
        openGraph: {
            title: "Servicii de Evacuare Auto | Donor Auto",
            description: "Donor Auto oferă servicii profesionale de evacuare auto disponibile 24/7 în toată Moldova. Soluții rapide, sigure și accesibile pentru tractări și recuperări auto.",
            url: `${domain}/services/car-evacuation`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Servicii de Evacuare Auto de la Donor Auto",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Servicii de Evacuare Auto | Donor Auto",
            description: "Servicii rapide și profesionale de evacuare auto oferite de Donor Auto. Disponibile 24/7 cu prețuri accesibile și asistență sigură în toată Moldova.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    subscription: {
        title: "Abonamente Donor Auto | Servicii de Evacuare și Asistență Tehnică",
        description: "Abonamente Donor Auto pentru servicii de evacuare auto și asistență tehnică. Beneficiază de suport 24/7 în toată Moldova. Sună la 060960960 pentru mai multe detalii.",
        keywords: "abonamente Donor Auto, servicii evacuare, asistență tehnică, tractări auto Moldova, evacuare vehicule blocate, suport tehnic auto, Donor Auto abonamente",
        openGraph: {
            title: "Abonamente Donor Auto | Servicii Complete Auto",
            description: "Explorează abonamentele Donor Auto pentru servicii de evacuare și asistență tehnică. Oferim suport 24/7, prețuri convenabile și muncitori calificați.",
            url: `${domain}/subscriptions`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Abonamente Donor Auto pentru Evacuare și Asistență Tehnică",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Abonamente Donor Auto | Servicii Complete Auto",
            description: "Alege abonamentele Donor Auto pentru servicii de evacuare și asistență tehnică auto. Beneficii exclusive și suport 24/7.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    services: {
        title: "Servicii Donor Auto | Tractări Auto și Asistență Tehnică",
        description: "Descoperă gama completă de servicii oferite de Donor Auto: tractări auto, asistență tehnică, pornirea motorului, înlocuirea roților și multe altele. Suport 24/7 în toată Moldova.",
        keywords: "servicii Donor Auto, tractări auto, asistență tehnică, tractare non-stop, pornire motor, înlocuire roți, servicii evacuare, Moldova, Chișinău",
        openGraph: {
            title: "Servicii Donor Auto | Tractări Auto și Asistență Tehnică",
            description: "Explorează serviciile Donor Auto: tractări auto, asistență tehnică, înlocuirea roților și multe altele. Disponibile 24/7 în toată Moldova.",
            url: `${domain}/service`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Servicii Donor Auto - Tractări Auto și Asistență Tehnică",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Servicii Donor Auto | Tractări Auto și Asistență Tehnică",
            description: "Descoperă serviciile Donor Auto: tractări auto și asistență tehnică, disponibile 24/7 în toată Moldova. Contactează-ne pentru mai multe detalii.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    rent: {
        title: "Închiriere Auto | Donor Auto | Mașini Disponibile 24/7",
        description: "Alege serviciile de închiriere auto de la Donor Auto. Oferim o gamă largă de mașini disponibile pentru închiriere pe termen scurt și lung. Contactează-ne pentru detalii.",
        keywords: "închiriere auto, Donor Auto închiriere, închirieri mașini Moldova, rent a car Chișinău, închirieri mașini ieftine, servicii închiriere auto",
        openGraph: {
            title: "Închiriere Auto | Donor Auto | Mașini Disponibile 24/7",
            description: "Donor Auto oferă servicii de închiriere auto în Moldova. Descoperă gama noastră de mașini și alege soluția ideală pentru nevoile tale.",
            url: `${domain}/services/ren`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Servicii de Închiriere Auto Donor Auto",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Închiriere Auto | Donor Auto",
            description: "Descoperă serviciile de închiriere auto oferite de Donor Auto. Mașini disponibile 24/7, prețuri avantajoase și condiții flexibile.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    shop: {
        title: "Magazin Donor Auto | Produse și Accesorii Auto de Calitate",
        description: "Descoperă gama variată de produse auto în magazinul Donor Auto. Accesorii, piese de schimb și produse pentru întreținerea vehiculului. Livrare rapidă și prețuri competitive.",
        keywords: "magazin auto, Donor Auto, produse auto, accesorii auto, piese de schimb, întreținere vehicul, produse auto Moldova, cumpărături online",
        openGraph: {
            title: "Magazin Donor Auto | Produse și Accesorii Auto",
            description: "Explorați magazinul Donor Auto pentru accesorii și produse auto de calitate. Livrare rapidă și oferte avantajoase pentru întreținerea vehiculului.",
            url: `${domain}/shop`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/shop-logo.sv`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Magazin Donor Auto - Produse și Accesorii Auto de Calitate",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Magazin Donor Auto | Produse și Accesorii Auto",
            description: "Găsiți produse auto și accesorii de calitate în magazinul Donor Auto. Livrare rapidă și prețuri avantajoase pentru întreținerea vehiculului.",
            images: [`${domain}/shop-logo.svg`],
        },
    },
    insurance: {
        title: "Servicii de Asigurare Auto | Donor Auto",
        description: "Alege serviciile de asigurare auto oferite de Donor Auto. Oferim asigurări RCA și CASCO, consultanță și soluții personalizate. Contactează-ne pentru mai multe detalii.",
        keywords: "asigurări auto, RCA, CASCO, servicii asigurare, Donor Auto asigurare, consultanță asigurări, Moldova, Chișinău, prețuri asigurare auto",
        openGraph: {
            title: "Servicii de Asigurare Auto | Donor Auto",
            description: "Donor Auto oferă asigurări RCA și CASCO pentru vehiculul tău. Beneficiază de suport rapid și soluții personalizate pentru nevoile tale.",
            url: "https://donorauto.md/services/insurance",
            siteName: "Donor Auto",
            images: [
                {
                    url: "https://donorauto.md/project-logo.svg",
                    width: 1200,
                    height: 630,
                    alt: "Servicii de Asigurare Auto Donor Auto - RCA și CASCO",
                },
            ],
            locale: "ro_MD",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Servicii de Asigurare Auto | Donor Auto",
            description: "Oferim asigurări RCA și CASCO pentru vehiculul tău. Contactează Donor Auto pentru soluții personalizate și suport rapid.",
            images: ["https://donorauto.md/project-logo.svg"],
        },
    },
    careers: {
        title: "Carieră la Donor Auto | Oportunități de Angajare",
        description: "Descoperă oportunitățile de angajare la Donor Auto. Alătură-te unei echipe profesioniste și contribuie la oferirea celor mai bune servicii auto din Moldova.",
        keywords: "carieră Donor Auto, joburi Donor Auto, angajare în Moldova, oportunități de muncă, locuri de muncă Chișinău, cariere în servicii auto",
        openGraph: {
            title: "Carieră la Donor Auto | Oportunități de Angajare",
            description: "Suntem în căutare de profesioniști pasionați. Aplică pentru un loc de muncă la Donor Auto și devino parte a echipei noastre.",
            url: `${domain}/services/careers`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Carieră la Donor Auto - Oportunități de Angajare",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Carieră la Donor Auto | Oportunități de Angajare",
            description: "Căutăm profesioniști care să se alăture echipei Donor Auto. Aplică acum pentru locuri de muncă în domeniul serviciilor auto.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    regions: {
        title: "Tractări Auto Non-Stop în Toată Moldova | DonorAuto",
        description: "DonorAuto oferă tractări auto non-stop pe întreg teritoriul Moldovei. Indiferent de locație sau oră, intervenim rapid pentru a te ajuta. Sună acum la (+373) 060960960.",
        keywords: "tractări auto, tractări auto Moldova, tractări non-stop, tractări rapide, evacuator Moldova, servicii auto Moldova, tractări Chișinău, tractări în regiuni, preț tractări auto",
        openGraph: {
            title: "Tractări Auto Non-Stop în Toată Moldova | DonorAuto",
            description: "Indiferent de locație, oră sau condiții meteo, DonorAuto oferă tractări auto rapide și de înaltă calitate. Sună la (+373) 060960960 pentru ajutor 24/7.",
            url: `${domain}/tractari-aut`,
            siteName: "DonorAuto",
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Tractări Auto Non-Stop în Moldova - DonorAuto",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Tractări Auto Non-Stop în Moldova | DonorAuto",
            description: "Servicii profesionale de tractări auto în toată Moldova. Intervenim rapid și eficient, 24/7. Sună la (+373) 060960960 pentru ajutor.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    cookie: {
        title: "Politica de Cookie-uri | Donor Auto",
        description: "Află mai multe despre modul în care utilizăm cookie-urile pe site-ul Donor Auto. Politica de Cookie-uri explică scopul utilizării acestora și cum poți gestiona preferințele tale.",
        keywords: "politica de cookie-uri, Donor Auto cookie-uri, utilizare cookie-uri, setări cookie-uri, politica de confidențialitate",
        openGraph: {
            title: "Politica de Cookie-uri | Donor Auto",
            description: "Descoperă cum folosim cookie-urile pentru a îmbunătăți experiența utilizatorilor pe site-ul Donor Auto. Vezi mai multe detalii în Politica noastră de Cookie-uri.",
            url: `${domain}/cookies-policy`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/cookies-policy-logo.sv`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Politica de Cookie-uri Donor Auto",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Politica de Cookie-uri | Donor Auto",
            description: "Vezi cum utilizăm cookie-urile pentru a oferi o experiență îmbunătățită pe site-ul Donor Auto. Politica de Cookie-uri explică detaliat scopul și gestionarea acestora.",
            images: [`${domain}/cookies-policy-logo.svg`],
        },
    },
    contacts: {
        title: "Contacte - Donor Auto | Sună-ne sau Scrie-ne",
        description: "Contactează Donor Auto pentru tractări auto, asigurări și servicii profesionale. Sună-ne la +373 960 960, scrie-ne la info@donorauto.md sau lasă o întrebare aici.",
        keywords: "contacte Donor Auto, telefon Donor Auto, email Donor Auto, servicii auto Moldova, suport Donor Auto, tractări auto Chișinău, servicii clienți Donor Auto",
        openGraph: {
            title: "Contactează Donor Auto - Sună sau Scrie",
            description: "Află cum poți contacta echipa Donor Auto: sună-ne, scrie-ne pe email sau lasă o întrebare pe site. Oferim suport rapid și eficient pentru clienții noștri.",
            url: `${domain}/contact`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Contact Donor Auto - Telefon și Email pentru Suport",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Contactează Donor Auto - Sună sau Scrie",
            description: "Contactează echipa Donor Auto pentru orice întrebare sau suport. Sună-ne la +373 960 960 sau scrie-ne la info@donorauto.md.",
            images: [`${domain}/project-logo.svg`],
        },
    },
    blog: {
        title: "Blog Donor Auto | Sfaturi și Informații Utile despre Auto",
        description: "Descoperă articolele de pe blogul Donor Auto. Sfaturi, informații utile și noutăți despre întreținerea vehiculelor, siguranță și tendințe auto.",
        keywords: "blog Donor Auto, sfaturi auto, întreținere vehicule, siguranță rutieră, articole auto, noutăți despre mașini, Donor Auto blog",
        openGraph: {
            title: "Blog Donor Auto | Sfaturi și Informații Utile despre Auto",
            description: "Citește articolele de pe blogul Donor Auto pentru a descoperi cele mai bune sfaturi despre întreținerea vehiculelor și siguranța pe drum.",
            url: `${domain}/blog`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/blog-logo.sv`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Blog Donor Auto - Sfaturi și Informații Utile despre Auto",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Blog Donor Auto | Sfaturi și Informații Utile despre Auto",
            description: "Articole utile despre întreținerea vehiculelor, siguranța rutieră și tendințe auto. Descoperă cele mai noi informații pe blogul Donor Auto.",
            images: [`${domain}/blog-logo.svg`],
        },
    },
    about: {
        title: "Despre Noi - Donor Auto | Servicii Profesionale pentru Tine și Mașina Ta",
        description: "Află despre Donor Auto, lider în servicii auto din Moldova. Oferim tractări auto non-stop, asigurări, spălătorii și servicii complete pentru mașina ta. Din 2008 suntem alături de clienți.",
        keywords: "despre noi, Donor Auto, tractări auto, asigurări auto, chirie auto, spălătorie auto, service auto, Moldova, Chișinău, servicii profesionale auto, istorie Donor Auto",
        openGraph: {
            title: "Despre Noi - Donor Auto | Lider în Servicii Auto",
            description: "Descoperă Donor Auto, o companie cu tradiție în servicii auto, oferind soluții complete pentru mașina ta: tractări auto, asigurări, spălătorii și multe altele.",
            url: `${domain}/about`,
            siteName: siteName,
            images: [
                {
                    url: `${domain}/project-logo.svg`,
                    width: sizes.width,
                    height: sizes.height,
                    alt: "Echipa Donor Auto oferă servicii auto complete în Moldova.",
                },
            ],
            locale,
            type,
        },
        twitter: {
            card: "summary_large_image",
            title: "Despre Noi - Donor Auto",
            description: "Servicii auto de calitate din 2008: tractări auto non-stop, asigurări auto și multe altele. Descoperă istoria noastră.",
            images: [`${domain}/project-logo.svg`],
        },
    }
};