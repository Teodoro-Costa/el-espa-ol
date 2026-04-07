// ============================================================
// RESTAURANT CONFIG — Los Gallegos
// ============================================================

const CONFIG = {

    // --- Language pair ---
    langPrimary: "es",
    langSecondary: "en",

    // --- Identity ---
    name: "Los Gallegos",
    subtitle: "Miami",
    type: { es: "Restaurante Español", en: "Spanish Restaurant" },
    locationTag: { es: "Tradición gallega en Bird Road", en: "Galician tradition on Bird Road" },
    description: {
        es: "Pulpo a la gallega, paella valenciana y el sabor auténtico de Galicia. Más de 40 años sirviendo a Miami como en casa.",
        en: "Galician octopus, Valencian paella, and the authentic taste of Galicia. Over 40 years serving Miami like family."
    },

    // --- About Section ---
    aboutHeading: { es: "No es un restaurante.<br>Es familia.", en: "Not a restaurant.<br>It's family." },
    aboutText: [
        {
            es: "Aquí no encontrarás platos de moda ni fusión innecesaria. Encontrarás el pulpo como lo hacen en Galicia, la tortilla española de toda la vida, y la paella que tarda 45 minutos porque las cosas buenas se hacen con calma.",
            en: "Here you won't find trendy dishes or unnecessary fusion. You'll find octopus the way they make it in Galicia, a proper Spanish omelet, and paella that takes 45 minutes because good things take time."
        },
        {
            es: "Los Gallegos es así desde hace más de 40 años: acogedor, generoso, auténtico. Como cenar en casa de la familia — donde te conocen por nombre y siempre tienen el vino perfecto.",
            en: "Los Gallegos has been like that for over 40 years: warm, generous, authentic. Like dining at the family home — where they know you by name and always have the perfect wine."
        }
    ],

    // --- Stats (shown below about text) ---
    stats: [
        { value: "4.5", label: "on Google" },
        { value: "415+", label: { es: "reseñas", en: "reviews" } }
    ],

    // --- Reviews ---
    reviews: [
        { text: "One of the best and most authentic Spanish restaurants in Miami.", cite: "— Google Reviews" },
        { text: "Feels like walking into a family restaurant in Galicia. 15 years coming here.", cite: "— Google Reviews" },
        { text: "The paella Valenciana and sangria were both delicious. Felt right at home.", cite: "— Google Reviews" },
        { text: "An authentic Spanish hole in the wall serving great quality food and wine.", cite: "— Yelp" },
        { text: "The ambiance was similar to restaurants in Spain. Waiters were funny and interactive.", cite: "— Google Reviews" }
    ],

    // --- Marquee (scrolling text in hero) ---
    marquee: "Pulpo a la Gallega · Paella Valenciana · Tortilla Española · Croquetas de Jamón · Gambas al Ajillo · Filet Mignon a los Gallegos · Caldo Gallego · Sangría",

    // --- Menu ---
    menu: [
        {
            id: "tapas",
            label: { es: "Tapas", en: "Tapas" },
            note: { es: "Frías y calientes, como en cualquier bar de España.", en: "Cold and hot, just like any bar in Spain." },
            groups: [
                {
                    title: { es: "Tapas Frías", en: "Cold Tapas" },
                    items: [
                        { name: "Tabla Ibérica", price: "16.95" },
                        { name: "Salpicón de Mariscos", price: "12.00" },
                        { name: "Boquerones en Vinagre", price: "9.95" },
                        { name: "Jamón Serrano y Queso Manchego", price: "12.95" },
                        { name: "Ensalada Rusa", price: "7.95" },
                        { name: "Aceitunas Aliñadas", price: "5.95" }
                    ]
                },
                {
                    title: { es: "Tapas Calientes", en: "Hot Tapas" },
                    items: [
                        { name: "Tortilla Española", price: "4.95" },
                        { name: "Gambas al Ajillo", price: "12.00" },
                        { name: "Patatas Bravas", price: "12.00" },
                        { name: "Chorizo a la Sidra", price: "13.00" },
                        { name: "Garbanzos Fritos", price: "7.95" },
                        { name: "Croquetas de Jamón", price: "8.95" },
                        { name: "Croquetas de Bacalao", price: "8.95" },
                        { name: "Calamares Fritos", price: "10.95" },
                        { name: "Chorizo Frito al Vino", price: "9.95" },
                        { name: "Pimientos Rellenos de Bacalao", price: "11.95" }
                    ]
                }
            ]
        },
        {
            id: "sopas",
            label: { es: "Sopas", en: "Soups" },
            groups: [{
                title: null,
                items: [
                    { name: "Sopa de Marisco", price: "8.95" },
                    { name: "Sopa Castellana", price: "6.95" },
                    { name: "Caldo Gallego", price: "7.95" }
                ]
            }]
        },
        {
            id: "paella",
            label: { es: "Paellas", en: "Paellas" },
            note: { es: "Para 2 personas. Preparación ~45 minutos.", en: "Serves 2. ~45 minute preparation." },
            groups: [{
                title: null,
                items: [
                    { name: "Paella Valenciana", price: "44.00" },
                    { name: "Paella de Mariscos", price: "50.00" },
                    { name: "Paella de Langosta", price: "80.00" }
                ]
            }]
        },
        {
            id: "pescado",
            label: { es: "Pescados", en: "Seafood" },
            groups: [
                {
                    title: { es: "Pescados y Mariscos", en: "Fish & Seafood" },
                    items: [
                        { name: "Pulpo a la Gallega", price: "17.00" },
                        { name: "Corvina a la Plancha", price: "22.95" },
                        { name: "Corvina a la Kosquera", price: "22.95" },
                        { name: "Bacalao a la Vizcaína", price: "21.95" },
                        { name: "Salmón a la Mostaza", price: "20.95" },
                        { name: "Salmón al Champagne", price: "22.95" },
                        { name: "Langosta a la Parrilla", price: "MP" }
                    ]
                },
                {
                    title: { es: "Carnes", en: "Meat" },
                    items: [
                        { name: "Filet Mignon a los Gallegos", price: "32.00" },
                        { name: "Chuletón de Ternera", price: "29.95" },
                        { name: "NY Steak a la Plancha", price: "21.50" },
                        { name: "Chuletas de Cordero", price: "26.95" },
                        { name: "Churrasco al Grill", price: "22.95" }
                    ]
                }
            ]
        },
        {
            id: "postres",
            label: { es: "Postres & Bebidas", en: "Desserts & Drinks" },
            groups: [
                {
                    title: { es: "Postres", en: "Desserts" },
                    items: [
                        { name: "Flan", price: "6.00" },
                        { name: "Natilla", price: "6.00" }
                    ]
                },
                {
                    title: { es: "Bebidas", en: "Drinks" },
                    items: [
                        { name: "Sangría (jarra)", price: "18.00" },
                        { name: "Vino de la Casa", price: "8.00" },
                        { name: "Cerveza", price: "5.00" }
                    ]
                }
            ]
        }
    ],

    // --- Contact ---
    contact: {
        address: "6549 Bird Rd<br>Miami, FL 33155",
        addressShort: "6549 Bird Rd, Miami, FL",
        phone: { number: "+13056613040", display: "(305) 661-3040" },
        hours: { es: "Lun — Jue 11:30–22:00 · Vie 11:30–23:00 · Sáb 12:00–23:00 · Dom 12:00–22:00", en: "Mon–Thu 11:30am–10pm · Fri 11:30am–11pm · Sat 12pm–11pm · Sun 12pm–10pm" },
        payments: "Cash, Visa, Mastercard",
        wifi: null,
        accessibility: { es: "Acceso para sillas de ruedas", en: "Wheelchair accessible" },
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.5!2d-80.3107!3d25.7375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b7e5c0b5d7ed%3A0x4a9b8e9c8f7d6e5a!2sLos%20Gallegos%20Restaurant!5e0!3m2!1sen!2sus!4v1",
        links: [
            { label: "Instagram", url: "https://www.instagram.com/losgallegosmiami/" },
            { label: "Facebook", url: "https://www.facebook.com/losgallegosmiami/" },
            { label: "OpenTable", url: "https://www.opentable.com/r/los-gallegos-restaurant-miami" }
        ]
    },

    // --- Theme (CSS variable overrides) ---
    theme: {
        "--terracotta": "#C41E3A",
        "--olive": "#FBBC04"
    }
};
