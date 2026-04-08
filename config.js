// ============================================================
// RESTAURANT CONFIG — El Español US
// ============================================================

const CONFIG = {

    // --- Language pair ---
    langPrimary: "es",
    langSecondary: "en",

    // --- Identity ---
    name: "El Español",
    subtitle: "Tapas & Market",
    type: { es: "Restaurante Español", en: "Spanish Restaurant" },
    locationTag: { es: "Sabor de Segovia en Miami", en: "A taste of Segovia in Miami" },
    description: {
        es: "Tapas auténticas, especialidades del chef segoviano y un mercado con productos importados de España. Cocina de verdad en el corazón de Miami.",
        en: "Authentic tapas, Segovian chef specials, and a market with imported Spanish products. Real cooking in the heart of Miami."
    },

    // --- About Section ---
    aboutHeading: { es: "No es solo un restaurante.<br>Es un rincón de España.", en: "Not just a restaurant.<br>It's a corner of Spain." },
    aboutText: [
        {
            es: "El Español nace de la mano de un chef segoviano que trae a Miami la cocina de toda la vida — sin atajos, sin fusión innecesaria. Aquí las croquetas se hacen como en casa, el pulpo llega a la mesa como en Galicia, y la carillada se cocina a fuego lento porque las prisas no caben en esta cocina.",
            en: "El Español was born from the hands of a Segovian chef who brings Miami the cooking of a lifetime — no shortcuts, no unnecessary fusion. Here the croquettes are made like at home, the octopus arrives at the table like in Galicia, and the pork cheeks are slow-cooked because there's no rush in this kitchen."
        },
        {
            es: "Más que un restaurante, es una bodega española donde puedes sentarte a comer unas tapas o llevarte jamón, membrillo y productos importados. Un sitio pequeño, auténtico y con alma — donde el chef te sirve, te habla y te hace sentir como en un pueblo de España.",
            en: "More than a restaurant, it's a Spanish bodega where you can sit down for tapas or take home jamón, membrillo, and imported products. A small, authentic spot with soul — where the chef serves you, talks to you, and makes you feel like you're in a small town in Spain."
        }
    ],

    // --- Stats (shown below about text) ---
    stats: [
        { value: "4.8", label: "on Google" },
        { value: "85+", label: { es: "reseñas", en: "reviews" } }
    ],

    // --- Reviews ---
    reviews: [
        { text: "The chef serves you and talks to you — it feels like being in a small town in Spain.", cite: "— Google Reviews" },
        { text: "One of the few restaurants where the food feels truly authentic. Staff is very friendly.", cite: "— Google Reviews" },
        { text: "Hidden gem with amazing food. The jamón croquettes were crispy and perfect.", cite: "— Google Reviews" },
        { text: "I have never been to a better Spanish restaurant in Miami. Food and service are the best.", cite: "— Google Reviews" },
        { text: "The gambas, garbanzos, and carrillada de cerdo — delicious tapas. A neighborhood gem.", cite: "— Google Reviews" },
        { text: "Prices are unbelievably low for the quality. Authentic Spanish cooking at its finest.", cite: "— Google Reviews" }
    ],

    // --- Marquee (scrolling text in hero) ---
    marquee: "Jamón Ibérico · Pulpo a la Gallega · Gambas al Ajillo · Carillada de Cerdo · Torreznos · Croquetas · Tarta de Santiago · Huevos Estrellados",

    // --- Menu ---
    menu: [
        {
            id: "tapas",
            label: { es: "Tapas", en: "Tapas" },
            note: { es: "Jueves: 50% en todas las tapas.", en: "Thursdays: 50% off all tapas." },
            groups: [
                {
                    title: { es: "Tapas Clásicas", en: "Classic Tapas" },
                    items: [
                        { name: "Papas Alioli", price: "4.99" },
                        { name: "Chorizo a la Sidra", price: "4.99" },
                        { name: "Chistorra al Vino Blanco", price: "4.99" },
                        { name: "Papas Bravas", price: "4.99" },
                        { name: "Aceitunas Aliñadas", price: "4.99" },
                        { name: "Salmorejo", price: "4.99" },
                        { name: "Gazpacho", price: "4.99" }
                    ]
                },
                {
                    title: { es: "Tapas de la Casa", en: "House Tapas" },
                    items: [
                        { name: "Mejillones al Vapor", price: "8.99" },
                        { name: "Champiñones al Ajillo", price: "8.99" },
                        { name: "Gambas al Ajillo", price: "12.99" },
                        { name: "Ensalada de Tomate y Atún", price: "8.99" },
                        { name: "Callos a la Madrileña", price: "8.99" },
                        { name: "Costillas de Cerdo Adobadas", price: "8.99" },
                        { name: "Hamburguesa Castellana", price: "8.99" },
                        { name: "Garbanzos Fritos con Chorizo", price: "8.99" },
                        { name: "Torreznos", price: "8.99" },
                        { name: "Lentejas de la Abuela", price: "8.99" }
                    ]
                }
            ]
        },
        {
            id: "tablas",
            label: { es: "Tablas", en: "Boards" },
            groups: [{
                title: null,
                items: [
                    { name: "Queso", price: "12.99" },
                    { name: "Papas con Carne", price: "12.99" },
                    { name: "Tabla de Embutidos", price: "13.99" }
                ]
            }]
        },
        {
            id: "especiales",
            label: { es: "Especiales del Chef", en: "Chef Specials" },
            note: { es: "Los platos que definen nuestra cocina.", en: "The dishes that define our kitchen." },
            groups: [{
                title: null,
                items: [
                    { name: "Carillada de Cerdo", price: "16.99" },
                    { name: "Arroz Semanal", price: "16.99" },
                    { name: "Pulpo a la Gallega", price: "16.99" },
                    { name: "Huevos Estrellados con Jamón", price: "16.99" },
                    { name: "Bacalao a la Riojana", price: "16.99" }
                ]
            }]
        },
        {
            id: "postres",
            label: { es: "Postres & Bebidas", en: "Desserts & Drinks" },
            groups: [
                {
                    title: { es: "Postres", en: "Desserts" },
                    items: [
                        { name: "Natillas", price: "6.49" },
                        { name: "Tarta de Queso", price: "8.99" },
                        { name: "Tarta de Santiago", price: "8.99" }
                    ]
                },
                {
                    title: { es: "Acompañamientos", en: "Sides" },
                    items: [
                        { name: "Arroz Blanco", price: "2.59" },
                        { name: "Alioli", price: "2.59" },
                        { name: "Pan Extra", price: "2.59" },
                        { name: "Pimientos Asados", price: "3.99" }
                    ]
                }
            ]
        }
    ],

    // --- Contact ---
    contact: {
        address: "12700 SW 122nd Ave, Ste 111<br>Miami, FL 33186",
        addressShort: "12700 SW 122nd Ave, Miami, FL",
        phone: { number: "+17864291236", display: "(786) 429-1236" },
        hours: { es: "Mar — Jue 10:00–17:00 · Vie — Sáb 10:00–21:00 · Dom — Lun Cerrado", en: "Tue–Thu 10am–5pm · Fri–Sat 10am–9pm · Sun–Mon Closed" },
        payments: "Cash, Visa, Mastercard",
        wifi: null,
        accessibility: { es: "Acceso para sillas de ruedas", en: "Wheelchair accessible" },
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.5!2d-80.3917!3d25.6507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9c1027431a0f7%3A0x7957eeccb5add212!2sEl%20Espa%C3%B1ol%20US!5e0!3m2!1sen!2sus!4v1",
        links: [
            { label: "Instagram", url: "https://www.instagram.com/elespanolus/" },
            { label: "Yelp", url: "https://www.yelp.com/biz/el-espanol-tapas-and-market-miami" }
        ]
    },

    // --- Theme (CSS variable overrides) ---
    theme: {
        "--terracotta": "#C41E3A",
        "--olive": "#FBBC04"
    }
};
