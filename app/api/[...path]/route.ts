import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEMO_PRODUCTS = [
  {
    id: 1, name: 'Brick au Thon', description: 'Croustillant fourré au thon, câpres et persil',
    category: 'FINGERFOOD', price: 3.5, cost: 1.2, available: true, minOrderQuantity: 10,
    ingredients: ['Feuille de brick', 'Thon', 'Câpres', 'Persil', 'Œuf'],
    allergens: ['Gluten', 'Poisson', 'Œuf'], image: null, popularity: 95,
    translations: { FR: { name: 'Brick au Thon', description: 'Croustillant fourré au thon, câpres et persil' }, EN: { name: 'Tuna Brick', description: 'Crispy pastry filled with tuna, capers and parsley' }, TR: { name: 'Ton Balıklı Börek', description: 'Ton balığı, kapari ve maydanoz dolgulu çıtır börek' } },
  },
  {
    id: 2, name: 'Salade Mechouia', description: 'Poivrons et tomates grillés, ail, huile d\'olive',
    category: 'STARTER', price: 4.0, cost: 1.5, available: true, minOrderQuantity: 10,
    ingredients: ['Poivrons', 'Tomates', 'Ail', 'Huile d\'olive', 'Piment'],
    allergens: [], image: null, popularity: 90,
    translations: { FR: { name: 'Salade Mechouia', description: 'Poivrons et tomates grillés, ail, huile d\'olive' }, EN: { name: 'Mechouia Salad', description: 'Grilled peppers and tomatoes, garlic, olive oil' }, TR: { name: 'Mechouia Salatası', description: 'Izgara biber ve domates, sarımsak, zeytinyağı' } },
  },
  {
    id: 3, name: 'Couscous Royal', description: 'Semoule fine, agneau, merguez, légumes de saison',
    category: 'MAIN', price: 18.0, cost: 7.0, available: true, minOrderQuantity: 10,
    ingredients: ['Semoule', 'Agneau', 'Merguez', 'Courgettes', 'Pois chiches', 'Carottes', 'Navets'],
    allergens: ['Gluten'], image: null, popularity: 98,
    translations: { FR: { name: 'Couscous Royal', description: 'Semoule fine, agneau, merguez, légumes de saison' }, EN: { name: 'Royal Couscous', description: 'Fine semolina, lamb, merguez, seasonal vegetables' }, TR: { name: 'Kraliyet Kuskus', description: 'İnce irmik, kuzu, merguez, mevsim sebzeleri' } },
  },
  {
    id: 4, name: 'Tajine Malsouka', description: 'Tourte feuilletée au poulet, épices et herbes fraîches',
    category: 'MAIN', price: 14.0, cost: 5.5, available: true, minOrderQuantity: 10,
    ingredients: ['Feuille malsouka', 'Poulet', 'Oignon', 'Persil', 'Épices'],
    allergens: ['Gluten', 'Œuf'], image: null, popularity: 85,
    translations: { FR: { name: 'Tajine Malsouka', description: 'Tourte feuilletée au poulet, épices et herbes fraîches' }, EN: { name: 'Malsouka Tajine', description: 'Flaky pastry pie with chicken, spices and fresh herbs' }, TR: { name: 'Malsouka Tajin', description: 'Tavuklu, baharatlı ve taze otlu yufka böreği' } },
  },
  {
    id: 5, name: 'Lablabi', description: 'Soupe de pois chiches épicée, harissa, œuf poché',
    category: 'SOUP', price: 5.0, cost: 1.8, available: true, minOrderQuantity: 15,
    ingredients: ['Pois chiches', 'Harissa', 'Pain rassis', 'Ail', 'Cumin', 'Œuf'],
    allergens: ['Gluten', 'Œuf'], image: null, popularity: 80,
    translations: { FR: { name: 'Lablabi', description: 'Soupe de pois chiches épicée, harissa, œuf poché' }, EN: { name: 'Lablabi', description: 'Spiced chickpea soup with harissa and poached egg' }, TR: { name: 'Lablabi', description: 'Harissa ve poşe yumurtalı baharatlı nohut çorbası' } },
  },
  {
    id: 6, name: 'Makroudh aux Dattes', description: 'Pâtisserie semoule et dattes, bain de miel',
    category: 'DESSERT', price: 3.0, cost: 1.0, available: true, minOrderQuantity: 20,
    ingredients: ['Semoule', 'Dattes', 'Miel', 'Huile', 'Eau de fleur d\'oranger'],
    allergens: ['Gluten'], image: null, popularity: 92,
    translations: { FR: { name: 'Makroudh aux Dattes', description: 'Pâtisserie semoule et dattes, bain de miel' }, EN: { name: 'Date Makroudh', description: 'Semolina and date pastry dipped in honey' }, TR: { name: 'Hurmalı Makroud', description: 'Bal banyosunda irmik ve hurma tatlısı' } },
  },
  {
    id: 7, name: 'Thé à la Menthe', description: 'Thé vert, menthe fraîche, pignons de pin',
    category: 'BEVERAGE', price: 2.5, cost: 0.8, available: true, minOrderQuantity: 10,
    ingredients: ['Thé vert', 'Menthe fraîche', 'Pignons de pin', 'Sucre'],
    allergens: ['Fruits à coque'], image: null, popularity: 88,
    translations: { FR: { name: 'Thé à la Menthe', description: 'Thé vert, menthe fraîche, pignons de pin' }, EN: { name: 'Mint Tea', description: 'Green tea, fresh mint, pine nuts' }, TR: { name: 'Nane Çayı', description: 'Yeşil çay, taze nane, çam fıstığı' } },
  },
  {
    id: 8, name: 'Ojja aux Crevettes', description: 'Crevettes mijotées dans une sauce tomate épicée aux poivrons',
    category: 'MAIN', price: 16.0, cost: 6.5, available: true, minOrderQuantity: 10,
    ingredients: ['Crevettes', 'Tomates', 'Poivrons', 'Harissa', 'Ail', 'Œuf'],
    allergens: ['Crustacés', 'Œuf'], image: null, popularity: 87,
    translations: { FR: { name: 'Ojja aux Crevettes', description: 'Crevettes mijotées dans une sauce tomate épicée aux poivrons' }, EN: { name: 'Shrimp Ojja', description: 'Shrimp simmered in spicy tomato-pepper sauce' }, TR: { name: 'Karidesli Ojja', description: 'Baharatlı domates-biber sosunda karides' } },
  },
  {
    id: 9, name: 'Salade Tunisienne', description: 'Tomates, concombres, oignons, olives, thon, œuf dur',
    category: 'STARTER', price: 4.5, cost: 1.6, available: true, minOrderQuantity: 10,
    ingredients: ['Tomates', 'Concombres', 'Oignons', 'Olives', 'Thon', 'Œuf dur'],
    allergens: ['Poisson', 'Œuf'], image: null, popularity: 82,
    translations: { FR: { name: 'Salade Tunisienne', description: 'Tomates, concombres, oignons, olives, thon, œuf dur' }, EN: { name: 'Tunisian Salad', description: 'Tomatoes, cucumbers, onions, olives, tuna, boiled egg' }, TR: { name: 'Tunus Salatası', description: 'Domates, salatalık, soğan, zeytin, ton, haşlanmış yumurta' } },
  },
  {
    id: 10, name: 'Baklawa', description: 'Couches de pâte filo, amandes, pistaches, sirop de fleur d\'oranger',
    category: 'DESSERT', price: 4.0, cost: 1.5, available: true, minOrderQuantity: 15,
    ingredients: ['Pâte filo', 'Amandes', 'Pistaches', 'Sirop', 'Eau de fleur d\'oranger'],
    allergens: ['Gluten', 'Fruits à coque'], image: null, popularity: 91,
    translations: { FR: { name: 'Baklawa', description: 'Couches de pâte filo, amandes, pistaches, sirop de fleur d\'oranger' }, EN: { name: 'Baklava', description: 'Layered filo, almonds, pistachios, orange blossom syrup' }, TR: { name: 'Baklava', description: 'Filo hamuru, badem, fıstık, portakal çiçeği şurubu' } },
  },
  {
    id: 11, name: 'Kefta Grillée', description: 'Brochettes de viande hachée aux épices, oignons et persil',
    category: 'FINGERFOOD', price: 5.0, cost: 2.0, available: true, minOrderQuantity: 10,
    ingredients: ['Bœuf haché', 'Oignons', 'Persil', 'Cumin', 'Paprika'],
    allergens: [], image: null, popularity: 86,
    translations: { FR: { name: 'Kefta Grillée', description: 'Brochettes de viande hachée aux épices' }, EN: { name: 'Grilled Kefta', description: 'Spiced ground meat skewers with onions and parsley' }, TR: { name: 'Izgara Köfte', description: 'Baharatlı kıyma şişleri, soğan ve maydanoz' } },
  },
  {
    id: 12, name: 'Citronnade Maison', description: 'Citron frais, menthe, eau de fleur d\'oranger',
    category: 'BEVERAGE', price: 3.0, cost: 0.9, available: true, minOrderQuantity: 10,
    ingredients: ['Citron', 'Menthe', 'Eau de fleur d\'oranger', 'Sucre'],
    allergens: [], image: null, popularity: 83,
    translations: { FR: { name: 'Citronnade Maison', description: 'Citron frais, menthe, eau de fleur d\'oranger' }, EN: { name: 'Homemade Lemonade', description: 'Fresh lemon, mint, orange blossom water' }, TR: { name: 'Ev Yapımı Limonata', description: 'Taze limon, nane, portakal çiçeği suyu' } },
  },
];

const DEMO_SERVICES = [
  { id: 1, name: 'Mariage', nameDe: null, occasion: 'BOTH' as const, description: 'Service traiteur complet pour votre mariage', descriptionDe: null, image: null, isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Événement d\'entreprise', nameDe: null, occasion: 'BUSINESS' as const, description: 'Cocktails, séminaires et événements corporate', descriptionDe: null, image: null, isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: 3, name: 'Fête privée', nameDe: null, occasion: 'PRIVATE' as const, description: 'Anniversaires, fiançailles et fêtes de famille', descriptionDe: null, image: null, isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
];

const DEMO_MENUS = [
  {
    id: 1, name: 'Menu Jasmin', description: 'Notre formule signature pour les grandes occasions',
    isActive: true, price: 45, image: null, minPeople: 20,
    steps: [{ label: 'Entrée', included: 2 }, { label: 'Plat', included: 1 }, { label: 'Dessert', included: 1 }, { label: 'Boisson', included: 1 }],
    menuProducts: [
      { id: 1, menuId: 1, productId: 1, product: DEMO_PRODUCTS[0] },
      { id: 2, menuId: 1, productId: 2, product: DEMO_PRODUCTS[1] },
      { id: 3, menuId: 1, productId: 3, product: DEMO_PRODUCTS[2] },
      { id: 4, menuId: 1, productId: 6, product: DEMO_PRODUCTS[5] },
      { id: 5, menuId: 1, productId: 7, product: DEMO_PRODUCTS[6] },
    ],
    menuServices: [{ id: 1, menuId: 1, serviceId: 1, service: DEMO_SERVICES[0] }],
  },
  {
    id: 2, name: 'Menu Médina', description: 'Saveurs authentiques pour vos événements d\'entreprise',
    isActive: true, price: 35, image: null, minPeople: 15,
    steps: [{ label: 'Entrée', included: 1 }, { label: 'Plat', included: 1 }, { label: 'Dessert', included: 1 }],
    menuProducts: [
      { id: 6, menuId: 2, productId: 9, product: DEMO_PRODUCTS[8] },
      { id: 7, menuId: 2, productId: 4, product: DEMO_PRODUCTS[3] },
      { id: 8, menuId: 2, productId: 10, product: DEMO_PRODUCTS[9] },
    ],
    menuServices: [{ id: 2, menuId: 2, serviceId: 2, service: DEMO_SERVICES[1] }],
  },
  {
    id: 3, name: 'Menu Bardo', description: 'Buffet de bouchées pour cocktails et réceptions',
    isActive: true, price: 25, image: null, minPeople: 30,
    steps: [{ label: 'Bouchées', included: 5 }, { label: 'Boisson', included: 2 }],
    menuProducts: [
      { id: 9, menuId: 3, productId: 1, product: DEMO_PRODUCTS[0] },
      { id: 10, menuId: 3, productId: 11, product: DEMO_PRODUCTS[10] },
      { id: 11, menuId: 3, productId: 7, product: DEMO_PRODUCTS[6] },
      { id: 12, menuId: 3, productId: 12, product: DEMO_PRODUCTS[11] },
    ],
    menuServices: [{ id: 3, menuId: 3, serviceId: 3, service: DEMO_SERVICES[2] }],
  },
];

const DEMO_ACCESSORIES = [
  { id: 1, name: 'Nappes en lin', description: 'Nappes en lin blanc, 180x300 cm', price: 5, quantityMode: 'FIXED', isActive: true },
  { id: 2, name: 'Vaisselle dorée', description: 'Service complet assiette, couverts et verre', price: 3, quantityMode: 'GUEST_COUNT', isActive: true },
  { id: 3, name: 'Centre de table fleuri', description: 'Arrangement floral jasmin et roses', price: 15, quantityMode: 'FIXED', isActive: true },
];

const DEMO_ORDERS = [
  {
    id: 1001, orderNumber: 'EC-2026-001', status: 'CONFIRMED',
    customerName: 'Sami Ben Ali', customerEmail: 'sami@example.com', customerPhone: '+216 98 123 456',
    eventType: 'Mariage', eventDate: '2026-12-20T18:00:00Z', guestCount: 150,
    deliveryAddress: '12 Rue de la Liberté, La Marsa, 2078',
    menu: { id: 1, name: 'Menu Jasmin' },
    items: [
      { productId: 1, name: 'Brick au Thon', quantity: 150, unitPrice: 3.5 },
      { productId: 3, name: 'Couscous Royal', quantity: 150, unitPrice: 18.0 },
      { productId: 10, name: 'Baklawa', quantity: 150, unitPrice: 4.0 },
    ],
    accessories: [
      { id: 2, name: 'Vaisselle dorée', quantity: 150, unitPrice: 3 },
      { id: 3, name: 'Centre de table fleuri', quantity: 15, unitPrice: 15 },
    ],
    subtotal: 4275, vatRate: 0.19, vatAmount: 812.25, total: 5087.25,
    paymentMethod: 'INVOICE', paymentStatus: 'PAID',
    createdAt: '2026-11-15T10:30:00Z', updatedAt: '2026-11-16T14:00:00Z',
    notes: 'Décoration florale jasmin demandée',
  },
  {
    id: 1002, orderNumber: 'EC-2026-002', status: 'PENDING',
    customerName: 'Nadia Khelifi', customerEmail: 'nadia.k@example.com', customerPhone: '+216 55 987 654',
    eventType: 'Événement d\'entreprise', eventDate: '2026-12-15T12:00:00Z', guestCount: 80,
    deliveryAddress: '45 Avenue Habib Bourguiba, Tunis, 1000',
    menu: { id: 2, name: 'Menu Médina' },
    items: [
      { productId: 2, name: 'Salade Mechouia', quantity: 80, unitPrice: 4.0 },
      { productId: 5, name: 'Lablabi', quantity: 80, unitPrice: 6.0 },
      { productId: 8, name: 'Ojja aux Crevettes', quantity: 80, unitPrice: 12.0 },
    ],
    accessories: [
      { id: 1, name: 'Nappes en lin', quantity: 10, unitPrice: 5 },
    ],
    subtotal: 1810, vatRate: 0.19, vatAmount: 343.90, total: 2153.90,
    paymentMethod: 'INVOICE', paymentStatus: 'PENDING',
    createdAt: '2026-11-28T09:15:00Z', updatedAt: '2026-11-28T09:15:00Z',
    notes: 'Séminaire annuel — service discret pendant les présentations',
  },
  {
    id: 1003, orderNumber: 'EC-2026-003', status: 'CONFIRMED',
    customerName: 'Ahmed Trabelsi', customerEmail: 'ahmed.t@example.com', customerPhone: '+216 22 456 789',
    eventType: 'Fête privée', eventDate: '2026-12-31T20:00:00Z', guestCount: 50,
    deliveryAddress: '8 Rue des Jasmins, Sidi Bou Said, 2026',
    menu: { id: 3, name: 'Menu Bardo' },
    items: [
      { productId: 4, name: 'Tajine Malsouka', quantity: 50, unitPrice: 14.0 },
      { productId: 9, name: 'Salade Tunisienne', quantity: 50, unitPrice: 3.5 },
      { productId: 7, name: 'Thé à la Menthe', quantity: 50, unitPrice: 2.0 },
      { productId: 6, name: 'Makroudh aux Dattes', quantity: 50, unitPrice: 4.0 },
    ],
    accessories: [
      { id: 2, name: 'Vaisselle dorée', quantity: 50, unitPrice: 3 },
      { id: 3, name: 'Centre de table fleuri', quantity: 5, unitPrice: 15 },
    ],
    subtotal: 1400, vatRate: 0.19, vatAmount: 266.00, total: 1666.00,
    paymentMethod: 'BANK_TRANSFER', paymentStatus: 'PAID',
    createdAt: '2026-11-20T16:45:00Z', updatedAt: '2026-11-22T11:00:00Z',
    notes: 'Réveillon du Nouvel An — terrasse avec vue mer',
  },
];

const DEMO_SYSTEM_STATUS = {
  id: 1, orderingPaused: false, pauseReason: '', pauseUntil: null,
  capacityLimit: 500, currentReservations: 12, dailyLimit: 5, perHourLimit: 2,
  weekendMultiplier: 1.5, enableAutoPause: false,
};

const json = (data: unknown) =>
  NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });

const handle = async (
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) => {
  const { path } = await context.params;
  const route = path[0];
  const method = req.method.toUpperCase();

  if (method === 'GET' || method === 'HEAD') {
    switch (route) {
      case 'products':
        if (path[1]) return json(DEMO_PRODUCTS.find((p) => p.id === Number(path[1])) ?? null);
        return json(DEMO_PRODUCTS);
      case 'menus':
        return json(DEMO_MENUS);
      case 'services':
        return json(DEMO_SERVICES);
      case 'accessories':
        return json(DEMO_ACCESSORIES);
      case 'orders':
        return json(DEMO_ORDERS);
      case 'system':
        if (path[1] === 'status') return json(DEMO_SYSTEM_STATUS);
        if (path[1] === 'closed-dates') return json([]);
        break;
      case 'team':
        if (path[1] === 'me') return json({ id: 1, email: 'demo@eclat-traiteur.com', name: 'Admin Démo', role: 'ADMIN', roleName: 'Administrateur', isOwner: true, permissions: [] });
        if (path[1] === 'members') return json([{ id: 1, email: 'demo@eclat-traiteur.com', firstName: 'Admin', lastName: 'Démo', role: 'ADMIN', isActive: true, lastLoginAt: new Date().toISOString(), createdAt: '2026-01-01', roleId: null, teamRole: null, permissions: [] }]);
        if (path[1] === 'roles') return json([]);
        if (path[1] === 'invites') return json([]);
        if (path[1] === 'audit') return json([]);
        if (path[1] === 'catalogue') return json({ resources: [], actions: [] });
        return json(null);
      case 'dashboard':
        return json({ orders: { total: 3, pending: 1, confirmed: 1, completed: 1 }, revenue: { today: 1666, week: 5087.25, month: 8907.15, growth: 12.5 }, todaysEvents: [{ id: 'EC-2026-003', client: 'Ahmed Trabelsi', time: '19:00', guests: 50, status: 'confirmed' }], recentOrders: [{ id: 'EC-2026-001', client: 'Sami Ben Ali', amount: 5087.25, status: 'paid', date: '2026-11-28' }, { id: 'EC-2026-002', client: 'Nadia Khelifi', amount: 2153.90, status: 'pending', date: '2026-11-30' }, { id: 'EC-2026-003', client: 'Ahmed Trabelsi', amount: 1666, status: 'paid', date: '2026-12-01' }] });
      case 'todos':
        return json([{ id: 1, text: 'Confirmer commande EC-2026-002', completed: false }, { id: 2, text: 'Préparer devis mariage Juin', completed: false }, { id: 3, text: 'Mise à jour carte printemps', completed: true }]);
    }
  }

  if (method === 'POST' && route === 'orders') {
    return json({ id: 1, status: 'PENDING', message: 'Commande reçue (mode démo)' }, );
  }

  if (method === 'POST' && route === 'contact') {
    return json({ success: true, message: 'Message reçu (mode démo)' });
  }

  if (route === 'todos') {
    if (method === 'POST') return json({ id: Date.now(), text: 'Nouvelle tâche', completed: false });
    if (method === 'PUT' || method === 'PATCH') return json({ id: Number(path[1]) || 1, text: 'Tâche modifiée', completed: true });
    if (method === 'DELETE') return json({ deleted: true });
  }

  return NextResponse.json(
    { error: 'Endpoint de démonstration — backend complet non connecté' },
    { status: 404 }
  );
};

export const GET = handle;
export const HEAD = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
export const OPTIONS = handle;
