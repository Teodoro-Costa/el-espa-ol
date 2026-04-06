// ============================================================
// RESTAURANT CONFIG — La Salumeria
// ============================================================

const CONFIG = {

    // --- Identity ---
    name: "La Salumeria",
    subtitle: "Roma",
    type: { it: "Salumeria Artigianale", en: "Artisan Deli" },
    locationTag: { it: "Nel cuore del Centro Storico", en: "In the heart of Historic Rome" },
    description: {
        it: "Panini gourmet, taglieri di salumi e formaggi, e il sapore autentico della tradizione italiana. Ogni giorno, dalle 11.",
        en: "Gourmet sandwiches, charcuterie boards, and the authentic taste of Italian tradition. Every day, from 11am."
    },

    // --- About Section ---
    aboutHeading: { it: "Non un locale.<br>Una bottega.", en: "Not a shop.<br>A tradition." },
    aboutText: [
        {
            it: "Qui non trovi il solito panino turistico. Trovi la porchetta tagliata al momento, i salumi scelti uno per uno, il pane fragrante che si sente dal marciapiede. Ogni ingrediente racconta una storia di territorio e di passione.",
            en: "Here you won't find the usual tourist sandwich. You'll find porchetta sliced to order, salumi hand-selected one by one, fragrant bread you can smell from the sidewalk. Every ingredient tells a story of land and passion."
        },
        {
            it: "La Salumeria è così: semplice, genuina, generosa. Come quando entri in una bottega di paese e il salumiere ti fa assaggiare tutto — solo che qui siamo a due passi dal Tevere.",
            en: "La Salumeria is like that: simple, genuine, generous. Like walking into a village deli where the shopkeeper lets you taste everything — except here we're a stone's throw from the Tiber."
        }
    ],

    // --- Stats (shown below about text) ---
    stats: [
        { value: "4.7", label: "su Google" },
        { value: "1800+", label: { it: "recensioni", en: "reviews" } }
    ],

    // --- Reviews ---
    reviews: [
        { text: "The porchetta sandwich was the best thing I ate in Rome!", cite: "— Google Reviews" },
        { text: "Incredible quality, generous portions, and the staff is so friendly.", cite: "— TripAdvisor" },
        { text: "A hidden gem near Ponte. Fresh bread, amazing salumi, great prices.", cite: "— Google Reviews" },
        { text: "Best sandwiches in Rome, hands down. The spicy salami is a must.", cite: "— Google Reviews" },
        { text: "We came back three times during our trip. Absolutely worth it.", cite: "— TripAdvisor" }
    ],

    // --- Marquee (scrolling text in hero) ---
    marquee: "Porchetta · Prosciutto di Parma · Salame Piccante · Burrata · Pecorino Romano · Taglieri Misti · Panini Gourmet · Aperol Spritz",

    // --- Menu ---
    menu: [
        {
            id: "panini",
            label: { it: "Panini", en: "Sandwiches" },
            note: { it: "Pane fresco ogni giorno, ingredienti di prima qualità.", en: "Fresh bread every day, top-quality ingredients." },
            groups: [{
                title: { it: "I Nostri Panini", en: "Our Sandwiches" },
                items: [
                    { name: "Porcello", price: "7.00" },
                    { name: "Keep Calm", price: "7.00" },
                    { name: "Fico", price: "7.50" },
                    { name: "Gran Gourmet", price: "8.00" },
                    { name: "Contadino", price: "7.00" },
                    { name: "Yankees", price: "7.50" },
                    { name: "Montesanto", price: "7.50" },
                    { name: "Umbro", price: "7.00" },
                    { name: "Vegetariano Caprese", price: "6.50" }
                ]
            }]
        },
        {
            id: "bruschette",
            label: { it: "Bruschette", en: "Bruschette" },
            groups: [{
                title: null,
                items: [
                    { name: "Maialina", price: "6.00" },
                    { name: "Classica Pomodoro", price: "4.00" },
                    { name: "Burrata e Pomodorini", price: "6.50" },
                    { name: "Prosciutto e Fichi", price: "6.00" }
                ]
            }]
        },
        {
            id: "taglieri",
            label: { it: "Taglieri", en: "Boards" },
            note: { it: "Salumi e formaggi selezionati da piccoli produttori.", en: "Cured meats and cheeses from small local producers." },
            groups: [
                {
                    title: { it: "Taglieri di Salumi", en: "Cured Meat Boards" },
                    items: [
                        { name: "Iberico", price: "14.00" },
                        { name: "Misto Italiano", price: "12.00" },
                        { name: "Prosciutto e Salame", price: "10.00" }
                    ]
                },
                {
                    title: { it: "Taglieri di Formaggi", en: "Cheese Boards" },
                    items: [
                        { name: "Selezione Formaggi", price: "12.00" },
                        { name: "Burrata Fresca", price: "8.00" },
                        { name: "Misto Salumi e Formaggi", price: "16.00" }
                    ]
                }
            ]
        },
        {
            id: "bevande",
            label: { it: "Bevande", en: "Drinks" },
            groups: [
                {
                    title: { it: "Spritz & Cocktail", en: "Spritz & Cocktails" },
                    items: [
                        { name: "Aperol Spritz", price: "5.00" },
                        { name: "Hugo Spritz", price: "5.00" }
                    ]
                },
                {
                    title: { it: "Birre", en: "Beer" },
                    items: [
                        { name: "Birra alla Spina", price: "4.00" },
                        { name: "Birra Artigianale", price: "5.00" }
                    ]
                },
                {
                    title: { it: "Vino", en: "Wine" },
                    items: [
                        { name: "Rosso della Casa", price: "12.00" },
                        { name: "Bianco della Casa", price: "12.00" }
                    ]
                },
                {
                    title: { it: "Analcolici", en: "Soft Drinks" },
                    items: [
                        { name: "Caffè Espresso", price: "1.50" },
                        { name: "Acqua 0.5l", price: "1.50" },
                        { name: "Coca Cola / Fanta / Sprite", price: "3.00" }
                    ]
                }
            ]
        }
    ],

    // --- Contact ---
    contact: {
        address: "Via del Banco di Santo Spirito, 24<br>00186 Roma RM",
        addressShort: "Via del Banco di Santo Spirito 24, Roma",
        phone: { number: "+390645427187", display: "06 4542 7187" },
        hours: { it: "Tutti i giorni, 11:00 — 23:30", en: "Daily, 11:00 AM — 11:30 PM" },
        payments: "Visa, Mastercard, Bancomat, Contanti",
        wifi: { it: "Non disponibile", en: "Not available" },
        accessibility: { it: "Accesso disabili", en: "Wheelchair accessible" },
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.8!2d12.4645!3d41.9000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f605b5551db3b%3A0x8fc050810e1c39c6!2sLa%20Salumeria!5e0!3m2!1sit!2sit!4v1",
        links: [
            { label: "Facebook", url: "https://www.facebook.com/lasalumeriaroma/" },
            { label: "TripAdvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g187791-d10522835-Reviews-La_Salumeria-Rome_Lazio.html" }
        ]
    },

    // --- Theme (CSS variable overrides) ---
    theme: {
        "--terracotta": "#A0522D",
        "--olive": "#5C6B4A"
    }
};
