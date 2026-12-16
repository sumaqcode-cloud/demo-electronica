/* =========================================================
   Electrónica Mega — Configuración central
   Edita este archivo para personalizar la tienda sin tocar el HTML.
   ========================================================= */
window.siteConfig = {
    businessName: 'Electrónica Mega',
    tagline: 'Tecnología que sí funciona.',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'ventas@electronicamega.pe',
    address: 'Av. Angamos 1500',
    city: 'Arequipa, Perú',
    currency: 'S/',

    schedule: [
        ['Lunes a sábado', '10:00 a.m. – 9:00 p.m.'],
        ['Domingos', '12:00 p.m. – 5:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['12:00', '17:00'],
            1: ['10:00', '21:00'], 2: ['10:00', '21:00'], 3: ['10:00', '21:00'],
            4: ['10:00', '21:00'], 5: ['10:00', '21:00'], 6: ['10:00', '21:00']
        }
    },

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- Catálogo ---------- */
    categories: [
        { id: 'celulares', name: 'Celulares' },
        { id: 'computo', name: 'Laptops y tablets' },
        { id: 'audio', name: 'Audio' },
        { id: 'gadgets', name: 'Gadgets' },
        { id: 'gaming', name: 'Gaming' }
    ],
    // icon: phone | laptop | tablet | headphones | watch | speaker | gamepad | charger | earbuds
    products: [
        { name: 'Smartphone Ultra Pro', photo: 'assets/img/productos/smartphone-pro.webp', category: 'celulares', icon: 'phone', price: 1250, oldPrice: 1399, specs: ['6.7" AMOLED', '256 GB', 'Cámara 108 MP'], badge: 'Más vendido' },
        { name: 'Smartphone Lite', photo: 'assets/img/productos/smartphone-lite.webp', category: 'celulares', icon: 'phone', price: 649, specs: ['6.5" 90 Hz', '128 GB', 'Batería 5000 mAh'] },
        { name: 'Laptop Gamer Pro 15"', photo: 'assets/img/productos/laptop-gamer.webp', category: 'computo', icon: 'laptop', price: 4290, specs: ['Core i7', '16 GB RAM', 'RTX 4060'], badge: 'Nuevo' },
        { name: 'Laptop Oficina 14"', photo: 'assets/img/productos/laptop-oficina.webp', category: 'computo', icon: 'laptop', price: 1899, specs: ['Ryzen 5', '8 GB RAM', 'SSD 512 GB'] },
        { name: 'Tablet 10" Wi-Fi', photo: 'assets/img/productos/tablet.webp', category: 'computo', icon: 'tablet', price: 799, specs: ['10.4" 2K', '64 GB', 'Lápiz incluido'] },
        { name: 'Audífonos Noise Cancelling', photo: 'assets/img/productos/audifonos.webp', category: 'audio', icon: 'headphones', price: 249, oldPrice: 299, specs: ['ANC activo', '30 h batería', 'Bluetooth 5.3'] },
        { name: 'Audífonos In-Ear', photo: 'assets/img/productos/in-ear.webp', category: 'audio', icon: 'earbuds', price: 129, specs: ['Estuche de carga', 'IPX5', '24 h total'] },
        { name: 'Parlante Bluetooth 20W', photo: 'assets/img/productos/parlante.webp', category: 'audio', icon: 'speaker', price: 189, specs: ['20 W', 'Resistente al agua', '12 h'] },
        { name: 'Smartwatch Sport', photo: 'assets/img/productos/smartwatch.webp', category: 'gadgets', icon: 'watch', price: 349, specs: ['GPS', 'Ritmo cardíaco', '5 ATM'] },
        { name: 'Cargador rápido 65W', photo: 'assets/img/productos/cargador.webp', category: 'gadgets', icon: 'charger', price: 89, specs: ['USB-C + USB-A', 'GaN', 'Laptop y celular'] },
        { name: 'Mando inalámbrico', photo: 'assets/img/productos/mando.webp', category: 'gaming', icon: 'gamepad', price: 159, specs: ['PC y consola', 'Vibración', 'Recargable'] }
    ],

    /* ---------- Oferta del día (cuenta regresiva hasta medianoche) ---------- */
    deal: {
        title: 'Combo Gamer',
        photo: 'assets/img/oferta.webp',
        description: 'Laptop Gamer Pro 15" + Audífonos Noise Cancelling + Mando inalámbrico.',
        price: 4390,
        oldPrice: 4698,
        icons: ['laptop', 'headphones', 'gamepad']
    },

    /* ---------- Servicio técnico ---------- */
    repairs: [
        { name: 'Cambio de pantalla', detail: 'Celulares y tablets', from: 120 },
        { name: 'Cambio de batería', detail: 'Celulares y laptops', from: 80 },
        { name: 'Mantenimiento de laptop', detail: 'Limpieza interna y pasta térmica', from: 70 },
        { name: 'Formateo y software', detail: 'Sistema, programas y respaldo', from: 50 }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera información sobre productos de Electrónica Mega.',
        product: 'Hola, quiero consultar stock y precio de: ',
        deal: 'Hola, me interesa la oferta del día: ',
        tecnico: 'Hola, necesito servicio técnico.'
    }
};
