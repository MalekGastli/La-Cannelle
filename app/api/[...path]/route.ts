import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEMO_PRODUCTS = [
  { id: 1, name: 'Servicekraft pro Stunde (mit Aufbau)', description: '', category: 'SERVICE', price: 38.08, cost: 15.23, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/servicekraft-pro-stunde-mit-aufbau-eigen.jpg', popularity: 99, translations: null },
  { id: 2, name: 'Whisky-Tumbler', description: '', category: 'RENTAL', price: 0.79, cost: 0.32, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Drink_Up_21__28Unsplash_29.jpg', popularity: 98, translations: null },
  { id: 3, name: 'Champagnerglas', description: '', category: 'RENTAL', price: 0.79, cost: 0.32, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Ale_or_champagne_glass_MET_DP-511-009.jpg', popularity: 97, translations: null },
  { id: 4, name: 'Faltzelt 3 × 3 m', description: '', category: 'RENTAL', price: 148.75, cost: 59.50, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-High_peak_frame_tent.jpg', popularity: 96, translations: null },
  { id: 5, name: 'Bankettstuhl', description: '', category: 'RENTAL', price: 5.83, cost: 2.33, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-thumbnail.jpg', popularity: 95, translations: null },
  { id: 6, name: 'Stehtisch mit Husse', description: '', category: 'RENTAL', price: 17.73, cost: 7.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/dinner-buffet-vip-2.jpg', popularity: 94, translations: null },
  { id: 7, name: 'Bierzeltgarnitur', description: '', category: 'RENTAL', price: 29.75, cost: 11.90, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Picnic_table_curves.jpg', popularity: 93, translations: null },
  { id: 8, name: 'Equipment-Pauschale Outdoor', description: 'Bierzeltgarnitur, Grill u. a.', category: 'EQUIPMENT', price: 785.40, cost: 314.16, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Grill_Out__28Unsplash_29.jpg', popularity: 92, translations: null },
  { id: 9, name: 'Buffet-Equipment-Pauschale p.P.', description: '', category: 'EQUIPMENT', price: 8.21, cost: 3.28, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-buffet-no-2.jpg', popularity: 91, translations: null },
  { id: 10, name: 'Beschilderung der Speisen', description: '', category: 'EQUIPMENT', price: 5.95, cost: 2.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lc-mb-dessert.jpg', popularity: 90, translations: null },
  { id: 11, name: 'Eiswürfel', description: '', category: 'BEVERAGE', price: 1.61, cost: 0.64, available: true, ingredients: [], allergens: [], image: null, popularity: 89, translations: null },
  { id: 12, name: 'Alkoholfreie Getränkepauschale', description: '', category: 'BEVERAGE', price: 13.09, cost: 5.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Francesco_Gallarotti_2016-09-09__28Unsplash_turH7sYoKOo_29.jpg', popularity: 88, translations: null },
  { id: 13, name: 'Weihnachtsmenü Vegetarisch & Vegan', description: '', category: 'SEASONAL', price: 47.08, cost: 18.83, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/weihnachtsmenue-2026-vegetarisch-vegan.jpg', popularity: 87, translations: null },
  { id: 14, name: 'Weihnachtsmenü Modern-Elegant', description: '', category: 'SEASONAL', price: 53.50, cost: 21.40, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/weihnachtsmenue-2026-modern-elegant.jpg', popularity: 86, translations: null },
  { id: 15, name: 'Weihnachtsmenü Festlich-Klassisch', description: '', category: 'SEASONAL', price: 51.36, cost: 20.54, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/weihnachtsmenue-2026-festlich-klassisch.jpg', popularity: 85, translations: null },
  { id: 16, name: 'Vegane Cookies', description: '', category: 'DESSERT', price: 4.49, cost: 1.80, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Oatmeal_cookies_on_a_plate.jpg', popularity: 84, translations: null },
  { id: 17, name: 'Soft Cookies', description: '', category: 'DESSERT', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Gourmet_Cookies__28Unsplash_29.jpg', popularity: 83, translations: null },
  { id: 18, name: 'Keksauswahl', description: '', category: 'DESSERT', price: 4.49, cost: 1.80, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/1920px-Assortment_of_Crackers__28Unsplash_29.jpg', popularity: 82, translations: null },
  { id: 19, name: 'Kuchenauswahl', description: '', category: 'DESSERT', price: 4.60, cost: 1.84, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/kuchenauswahl.jpg', popularity: 81, translations: null },
  { id: 20, name: 'Blechkuchen', description: '', category: 'DESSERT', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/blechkuchen.jpg', popularity: 80, translations: null },
  { id: 21, name: 'Bananenbrot', description: '', category: 'DESSERT', price: 5.89, cost: 2.36, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/bananenbrot.jpg', popularity: 79, translations: null },
  { id: 22, name: 'Mini Sweets', description: '', category: 'DESSERT', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-sweets.jpg', popularity: 78, translations: null },
  { id: 23, name: 'Mini Cannelle Dessert', description: '', category: 'DESSERT', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-cannelle-dessert.jpg', popularity: 77, translations: null },
  { id: 24, name: 'Pistazien-Mousse au Chocolat', description: '', category: 'DESSERT', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/pistazien-mousse-au-chocolat.jpg', popularity: 76, translations: null },
  { id: 25, name: 'Lotus-Zitronencreme mit Himbeere', description: '', category: 'DESSERT', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lotus-zitronencreme-mit-himbeere.jpg', popularity: 75, translations: null },
  { id: 26, name: 'Schoko-Kokos-Pudding (vegan)', description: '', category: 'DESSERT', price: 7.06, cost: 2.82, available: true, ingredients: [], allergens: [], image: null, popularity: 74, translations: null },
  { id: 27, name: 'Hafermilch-Creme (vegan)', description: '', category: 'DESSERT', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: null, popularity: 73, translations: null },
  { id: 28, name: 'Apfelcreme (vegan)', description: '', category: 'DESSERT', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/americano-panna-cotta.jpg', popularity: 72, translations: null },
  { id: 29, name: 'Crème brûlée', description: '', category: 'DESSERT', price: 8.03, cost: 3.21, available: true, ingredients: [], allergens: [], image: null, popularity: 71, translations: null },
  { id: 30, name: 'Panna Cotta mit Beeren', description: '', category: 'DESSERT', price: 8.03, cost: 3.21, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/panna-cotta-mit-beeren.jpg', popularity: 70, translations: null },
  { id: 31, name: 'Mango Panna Cotta', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mango-panna-cotta.jpg', popularity: 69, translations: null },
  { id: 32, name: 'Americano Panna Cotta', description: '', category: 'DESSERT', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/americano-panna-cotta.jpg', popularity: 68, translations: null },
  { id: 33, name: 'Tiramisu', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/tiramisu.jpg', popularity: 67, translations: null },
  { id: 34, name: 'Sticky Rice mit Mango', description: '', category: 'DESSERT', price: 7.38, cost: 2.95, available: true, ingredients: [], allergens: [], image: null, popularity: 66, translations: null },
  { id: 35, name: 'Schoko-Soufflé mit flüssigem Kern', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/schoko-souffle-mit-fluessigem-kern.jpg', popularity: 65, translations: null },
  { id: 36, name: 'Papaya-Mousse mit Akazienhonig', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mango-panna-cotta.jpg', popularity: 64, translations: null },
  { id: 37, name: 'Zitronengras-Panna-Cotta mit Mango-Konfit', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/zitronengras-panna-cotta-mit-mango-konfit.jpg', popularity: 63, translations: null },
  { id: 38, name: 'Panna Cotta mit roter Grütze', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/panna-cotta-mit-roter-gruetze.jpg', popularity: 62, translations: null },
  { id: 39, name: 'Mousse au Chocolat', description: '', category: 'DESSERT', price: 8.45, cost: 3.38, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mousse-au-chocolat.jpg', popularity: 61, translations: null },
  { id: 40, name: 'Limonencreme mit Amaranth, Honig und Nüssen', description: '', category: 'DESSERT', price: 9.52, cost: 3.81, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/limonencreme-mit-amaranth-honig-und-nuessen.jpg', popularity: 60, translations: null },
  { id: 41, name: 'Mini-Dessert im Glas', description: '', category: 'DESSERT', price: 6.31, cost: 2.52, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-dessert-im-glas.jpg', popularity: 59, translations: null },
  { id: 42, name: 'Macarons (Auswahl)', description: '', category: 'DESSERT', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/macarons-auswahl-eigen.jpg', popularity: 58, translations: null },
  { id: 43, name: 'Zupfkuchen', description: '', category: 'DESSERT', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/kuchenauswahl-2.jpg', popularity: 57, translations: null },
  { id: 44, name: 'Lemon Cake', description: '', category: 'DESSERT', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: null, popularity: 56, translations: null },
  { id: 45, name: 'Schokokuchen', description: '', category: 'DESSERT', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/schokokuchen-eigen.jpg', popularity: 55, translations: null },
  { id: 46, name: 'Kirsch-Schokokuchen', description: '', category: 'DESSERT', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/kirsch-schokokuchen.jpg', popularity: 54, translations: null },
  { id: 47, name: 'Karottenkuchen', description: '', category: 'DESSERT', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/karottenkuchen.jpg', popularity: 53, translations: null },
  { id: 48, name: 'Donauwelle', description: '', category: 'DESSERT', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lc-kuchenbuffet.jpg', popularity: 52, translations: null },
  { id: 49, name: 'Brownie', description: '', category: 'DESSERT', price: 5.14, cost: 2.06, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/brownie.jpg', popularity: 51, translations: null },
  { id: 50, name: 'Cheesecake', description: '', category: 'DESSERT', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/cheesecake.jpg', popularity: 50, translations: null },
  { id: 51, name: 'American Cheesecake mit Heidelbeeren', description: '', category: 'DESSERT', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/american-cheesecake-mit-heidelbeeren.jpg', popularity: 99, translations: null },
  { id: 52, name: 'Dinner-Buffet VIP', description: '', category: 'BUFFET', price: 41.65, cost: 16.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/dinner-buffet-vip.jpg', popularity: 98, translations: null },
  { id: 53, name: 'Lunch-Buffet VIP', description: '', category: 'BUFFET', price: 35.70, cost: 14.28, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-buffet-vip.jpg', popularity: 97, translations: null },
  { id: 54, name: 'Lunch-Buffet Crew', description: '', category: 'BUFFET', price: 29.75, cost: 11.90, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-buffet-crew.jpg', popularity: 96, translations: null },
  { id: 55, name: 'Brunch-Buffet', description: '', category: 'BUFFET', price: 33.32, cost: 13.33, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/brunch-buffet.jpg', popularity: 95, translations: null },
  { id: 56, name: 'Sushi-Platte Deluxe', description: '80 Inside-Out', category: 'BUFFET', price: 41.73, cost: 16.69, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/sushi-platte-deluxe-80-inside-out.jpg', popularity: 94, translations: null },
  { id: 57, name: 'Sushi-Platte (84 Stück)', description: '', category: 'BUFFET', price: 31.03, cost: 12.41, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/sushi-platte-84-stueck.jpg', popularity: 93, translations: null },
  { id: 58, name: 'Flying Buffet mit Topping- & Live-Station', description: '', category: 'BUFFET', price: 26.75, cost: 10.70, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/flying-buffet-mit-topping-live-station.jpg', popularity: 92, translations: null },
  { id: 59, name: 'BBQ Package', description: '', category: 'BUFFET', price: 37.45, cost: 14.98, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/bbq-package-eigen.jpg', popularity: 91, translations: null },
  { id: 60, name: 'Lunch-Buffet No. 3', description: '', category: 'BUFFET', price: 42.69, cost: 17.08, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-buffet-no-3.jpg', popularity: 90, translations: null },
  { id: 61, name: 'Lunch-Buffet No. 2', description: '', category: 'BUFFET', price: 39.48, cost: 15.79, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-buffet-no-2.jpg', popularity: 89, translations: null },
  { id: 62, name: 'Lunch-Buffet No. 1', description: '', category: 'BUFFET', price: 35.20, cost: 14.08, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-buffet-no-1.jpg', popularity: 88, translations: null },
  { id: 63, name: 'Lunch-Menü Vegan', description: 'Gericht + Mini-Dessert', category: 'LUNCH_MENU', price: 26.64, cost: 10.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-menue-vegan-gericht-mini-dessert.jpg', popularity: 87, translations: null },
  { id: 64, name: 'Lunch-Menü Veggie', description: 'Gericht + Mini-Dessert', category: 'LUNCH_MENU', price: 25.57, cost: 10.23, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-menue-veggie-gericht-mini-dessert.jpg', popularity: 86, translations: null },
  { id: 65, name: 'Lunch-Menü Fleisch', description: 'Gericht + Mini-Dessert', category: 'LUNCH_MENU', price: 27.71, cost: 11.08, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-menue-fleisch-gericht-mini-dessert.jpg', popularity: 85, translations: null },
  { id: 66, name: 'Überbackene Zucchini', description: '', category: 'MAIN', price: 19.15, cost: 7.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/ueberbackene-zucchini.jpg', popularity: 84, translations: null },
  { id: 67, name: 'Penne Tricolore Arrabbiata mit Garnelen', description: '', category: 'MAIN', price: 22.47, cost: 8.99, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/penne-tricolore-arrabbiata-mit-garnelen.jpg', popularity: 83, translations: null },
  { id: 68, name: 'Saltimbocca von der Hähnchenbrust', description: '', category: 'MAIN', price: 22.47, cost: 8.99, available: true, ingredients: [], allergens: [], image: null, popularity: 82, translations: null },
  { id: 69, name: 'Paella', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: null, popularity: 81, translations: null },
  { id: 70, name: 'Ravioli mit Trüffelfüllung', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/ravioli-mit-trueffelfuellung.jpg', popularity: 80, translations: null },
  { id: 71, name: 'Gefüllte Tortellini mit Thymian und Parmesan', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/gefuellte-tortellini-mit-thymian-und-parmesan-eigen.jpg', popularity: 79, translations: null },
  { id: 72, name: 'Tikka Masala mit Tofu', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: null, popularity: 78, translations: null },
  { id: 73, name: 'Tikka Masala mit Hähnchen', description: '', category: 'MAIN', price: 21.29, cost: 8.52, available: true, ingredients: [], allergens: [], image: null, popularity: 77, translations: null },
  { id: 74, name: 'Tandoori-Hähnchen mit Reis', description: '', category: 'MAIN', price: 21.29, cost: 8.52, available: true, ingredients: [], allergens: [], image: null, popularity: 76, translations: null },
  { id: 75, name: 'Linsencurry', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: null, popularity: 75, translations: null },
  { id: 76, name: 'Tofu Thai Curry mit Reis', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/tofu-thai-curry-mit-reis.jpg', popularity: 74, translations: null },
  { id: 77, name: 'Hähnchen Thai Curry mit Reis', description: '', category: 'MAIN', price: 22.36, cost: 8.94, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/haehnchen-thai-curry-mit-reis.jpg', popularity: 73, translations: null },
  { id: 78, name: 'Penne Lachs-Spinat', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: null, popularity: 72, translations: null },
  { id: 79, name: 'Penne Arrabbiata', description: '', category: 'MAIN', price: 21.29, cost: 8.52, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/penne-arrabbiata.jpg', popularity: 71, translations: null },
  { id: 80, name: 'Penne Alfredo mit Hähnchen', description: '', category: 'MAIN', price: 22.36, cost: 8.94, available: true, ingredients: [], allergens: [], image: null, popularity: 70, translations: null },
  { id: 81, name: 'Ungarisches Gulasch mit Spätzle', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lc-mb-teller.jpg', popularity: 69, translations: null },
  { id: 82, name: 'Lachsfilet auf Kartoffelgratin', description: 'mit Rosenkohl', category: 'MAIN', price: 24.50, cost: 9.80, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lachsfilet-auf-kartoffelgratin-und-rosenkohl.jpg', popularity: 68, translations: null },
  { id: 83, name: 'Involtini von der Hähnchenbrust', description: 'mit mediterranem Gemüse', category: 'MAIN', price: 23.43, cost: 9.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/involtini-von-der-haehnchenbrust-mit-mediterranem-gemuese.jpg', popularity: 67, translations: null },
  { id: 84, name: 'Hähnchenschnitzel mit Bratkartoffeln', description: '', category: 'MAIN', price: 23.43, cost: 9.37, available: true, ingredients: [], allergens: [], image: null, popularity: 66, translations: null },
  { id: 85, name: 'Geschmorte Ochsenbäckchen mit Kartoffelstampf', description: '', category: 'MAIN', price: 23.43, cost: 9.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/geschmorte-ochsenbaeckchen-mit-kartoffelstampf-eigen.jpg', popularity: 65, translations: null },
  { id: 86, name: 'Lasagne mit Rinderhackfleisch', description: '', category: 'MAIN', price: 23.43, cost: 9.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lasagne-mit-rinderhackfleisch.jpg', popularity: 64, translations: null },
  { id: 87, name: 'Gemüselasagne', description: '', category: 'MAIN', price: 21.29, cost: 8.52, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/gemueselasagne.jpg', popularity: 63, translations: null },
  { id: 88, name: 'Hawaii Poke mit Tofu', description: '', category: 'MAIN', price: 23.43, cost: 9.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/hawaii-poke-mit-tofu.jpg', popularity: 62, translations: null },
  { id: 89, name: 'Hawaii Poke mit Thunfisch', description: '', category: 'MAIN', price: 23.43, cost: 9.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/hawaii-poke-mit-thunfisch.jpg', popularity: 61, translations: null },
  { id: 90, name: 'Osaka Bowl mit Rind & Udon', description: '', category: 'MAIN', price: 20.22, cost: 8.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/osaka-bowl-mit-rind-udon.jpg', popularity: 60, translations: null },
  { id: 91, name: 'Marrakech Bowl mit Garnelen & Couscous', description: '', category: 'MAIN', price: 22.36, cost: 8.94, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/marrakech-bowl-mit-garnelen-couscous.jpg', popularity: 59, translations: null },
  { id: 92, name: 'Falafel Bowl mit Couscous', description: '', category: 'MAIN', price: 20.87, cost: 8.35, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/falafel-bowl-mit-couscous.jpg', popularity: 58, translations: null },
  { id: 93, name: 'Kartoffelsuppe', description: '', category: 'SOUP', price: 9.52, cost: 3.81, available: true, ingredients: [], allergens: [], image: null, popularity: 57, translations: null },
  { id: 94, name: 'Tomatencremesuppe', description: '', category: 'SOUP', price: 6.31, cost: 2.52, available: true, ingredients: [], allergens: [], image: null, popularity: 56, translations: null },
  { id: 95, name: 'Kürbiscremesuppe', description: '', category: 'SOUP', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: null, popularity: 55, translations: null },
  { id: 96, name: 'Ingwer-Karotten-Suppe', description: '', category: 'SOUP', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: null, popularity: 54, translations: null },
  { id: 97, name: 'Nudelsalat im Glas', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/nudelsalat-im-glas.jpg', popularity: 53, translations: null },
  { id: 98, name: 'Italienischer Nudelsalat', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/italienischer-nudelsalat-eigen.jpg', popularity: 52, translations: null },
  { id: 99, name: 'Thai-Salat', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/thai-salat.jpg', popularity: 51, translations: null },
  { id: 100, name: 'Römersalat', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: null, popularity: 50, translations: null },
  { id: 101, name: 'Gemischter Blattsalat', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/gemischter-blattsalat.jpg', popularity: 99, translations: null },
  { id: 102, name: 'Feldsalat mit Orange', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: null, popularity: 98, translations: null },
  { id: 103, name: 'Pesto-Nudelsalat', description: 'Rosso/Verde', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: null, popularity: 97, translations: null },
  { id: 104, name: 'Krautsalat', description: '', category: 'STARTER', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lc-glas-buffet-salat.jpg', popularity: 96, translations: null },
  { id: 105, name: 'Couscous-Falafel-Salat', description: '', category: 'STARTER', price: 11.66, cost: 4.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/couscous-falafel-salat.jpg', popularity: 95, translations: null },
  { id: 106, name: 'Caesar Salad', description: '', category: 'STARTER', price: 11.66, cost: 4.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/caesar-salad.jpg', popularity: 94, translations: null },
  { id: 107, name: 'Bulgur-Salat', description: '', category: 'STARTER', price: 11.66, cost: 4.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/bulgur-salat.jpg', popularity: 93, translations: null },
  { id: 108, name: 'Bauernsalat', description: '', category: 'STARTER', price: 11.66, cost: 4.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/bauernsalat.jpg', popularity: 92, translations: null },
  { id: 109, name: 'Vitello Tonnato', description: '', category: 'STARTER', price: 14.87, cost: 5.95, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/vitello-tonnato.jpg', popularity: 91, translations: null },
  { id: 110, name: 'Carpaccio vom Rind', description: '', category: 'STARTER', price: 14.87, cost: 5.95, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/carpaccio-vom-rind.jpg', popularity: 90, translations: null },
  { id: 111, name: 'Burrata mit Melonen-Salsa & Rucola', description: '', category: 'STARTER', price: 15.94, cost: 6.38, available: true, ingredients: [], allergens: [], image: null, popularity: 89, translations: null },
  { id: 112, name: 'Bruschetta Trio', description: 'Lachs, Mozzarella, Avocado', category: 'STARTER', price: 12.73, cost: 5.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/bruschetta-trio-lachs-mozzarella-avocado.jpg', popularity: 88, translations: null },
  { id: 113, name: 'Antipasti-Auswahl', description: '', category: 'STARTER', price: 14.87, cost: 5.95, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/antipasti-auswahl.jpg', popularity: 87, translations: null },
  { id: 114, name: 'Drachenfrucht-Smoothie', description: '', category: 'BREAKFAST', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/obstglas-2.jpg', popularity: 86, translations: null },
  { id: 115, name: 'Obstplatte', description: '', category: 'BREAKFAST', price: 9.95, cost: 3.98, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/obstplatte.jpg', popularity: 85, translations: null },
  { id: 116, name: 'Belegte Schnittchen', description: '', category: 'BREAKFAST', price: 5.89, cost: 2.36, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/belegte-schnittchen-eigen.jpg', popularity: 84, translations: null },
  { id: 117, name: 'Halbe belegte Brötchen', description: '', category: 'BREAKFAST', price: 4.07, cost: 1.63, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halbe-belegte-broetchen.jpg', popularity: 83, translations: null },
  { id: 118, name: 'Belegte Brötchen', description: '', category: 'BREAKFAST', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/belegte-broetchen.jpg', popularity: 82, translations: null },
  { id: 119, name: 'Amerikaner', description: '', category: 'BREAKFAST', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: null, popularity: 81, translations: null },
  { id: 120, name: 'Laugengebäck', description: '', category: 'BREAKFAST', price: 4.49, cost: 1.80, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/laugengebaeck-eigen.jpg', popularity: 80, translations: null },
  { id: 121, name: 'Italienisches Gebäck', description: '', category: 'BREAKFAST', price: 3.53, cost: 1.41, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/italienisches-gebaeck.jpg', popularity: 79, translations: null },
  { id: 122, name: 'Schoko-Mürbchen', description: '', category: 'BREAKFAST', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: null, popularity: 78, translations: null },
  { id: 123, name: 'Mini-Schokocroissant', description: '', category: 'BREAKFAST', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-schokocroissant-eigen.jpg', popularity: 77, translations: null },
  { id: 124, name: 'Mini-Croissant', description: '', category: 'BREAKFAST', price: 3.00, cost: 1.20, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-croissant.jpg', popularity: 76, translations: null },
  { id: 125, name: 'Porridge', description: '', category: 'BREAKFAST', price: 5.89, cost: 2.36, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/porridge.jpg', popularity: 75, translations: null },
  { id: 126, name: 'Acai Bowl', description: '', category: 'BREAKFAST', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/acai-bowl.jpg', popularity: 74, translations: null },
  { id: 127, name: 'Donuts (Auswahl)', description: '', category: 'BREAKFAST', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: null, popularity: 73, translations: null },
  { id: 128, name: 'Berliner (Auswahl)', description: '', category: 'BREAKFAST', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: null, popularity: 72, translations: null },
  { id: 129, name: 'Mürbchen', description: '', category: 'BREAKFAST', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: null, popularity: 71, translations: null },
  { id: 130, name: 'Schokobrötchen', description: '', category: 'BREAKFAST', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/schokobroetchen-eigen.jpg', popularity: 70, translations: null },
  { id: 131, name: 'Franzbrötchen', description: '', category: 'BREAKFAST', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: null, popularity: 69, translations: null },
  { id: 132, name: 'Croissants (Auswahl)', description: '', category: 'BREAKFAST', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/croissants-auswahl.jpg', popularity: 68, translations: null },
  { id: 133, name: 'Obstglas', description: '', category: 'BREAKFAST', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/obstglas.jpg', popularity: 67, translations: null },
  { id: 134, name: 'Fruchtjoghurt', description: '', category: 'BREAKFAST', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fruchtjoghurt.jpg', popularity: 66, translations: null },
  { id: 135, name: 'Bircher Müsli', description: '', category: 'BREAKFAST', price: 6.31, cost: 2.52, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/bircher-muesli.jpg', popularity: 65, translations: null },
  { id: 136, name: 'Frühstück Gourmet', description: '', category: 'BREAKFAST', price: 29.85, cost: 11.94, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fruehstueck-gourmet.jpg', popularity: 64, translations: null },
  { id: 137, name: 'Frühstück Basic', description: '', category: 'BREAKFAST', price: 19.15, cost: 7.66, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fruehstueck-basic.jpg', popularity: 63, translations: null },
  { id: 138, name: 'Mini Osaka Wok', description: 'mit Rinderhüfte & Udon', category: 'MINI_BOWL', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-osaka-wok-mit-rinderhuefte-udon.jpg', popularity: 62, translations: null },
  { id: 139, name: 'Mini Hawaii Poke Bowl', description: 'Tofu oder Tuna', category: 'MINI_BOWL', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-hawaii-poke-bowl-tofu-oder-tuna.jpg', popularity: 61, translations: null },
  { id: 140, name: 'Mini Falafel Bowl mit Minzjoghurt', description: '', category: 'MINI_BOWL', price: 10.59, cost: 4.24, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-falafel-bowl-mit-minzjoghurt.jpg', popularity: 60, translations: null },
  { id: 141, name: 'Belegtes Croissant', description: 'Käse/Salami/Schinken/Camembert', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/belegtes-croissant-kaese-salami-schinken-camembert.jpg', popularity: 59, translations: null },
  { id: 142, name: 'Belegter Bagel', description: 'Guacamole/Hummus/Lachs/Caprese', category: 'SANDWICH', price: 12.73, cost: 5.09, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/belegter-bagel-guacamole-hummus-lachs-caprese.jpg', popularity: 58, translations: null },
  { id: 143, name: 'Halber belegter Bagel', description: 'Guacamole/Hummus/Lachs/Caprese', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-belegter-bagel-guacamole-hummus-lachs-caprese.jpg', popularity: 57, translations: null },
  { id: 144, name: 'Halber Bagel mit Frischkäse', description: '', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-bagel-mit-frischkaese.jpg', popularity: 56, translations: null },
  { id: 145, name: 'Halber Wrap Landschinken', description: '', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-wrap-landschinken.jpg', popularity: 55, translations: null },
  { id: 146, name: 'Halber Wrap Lachs', description: '', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-wrap-lachs.jpg', popularity: 54, translations: null },
  { id: 147, name: 'Halber Wrap Chicken Sweet Chili', description: '', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-wrap-chicken-sweet-chili.jpg', popularity: 53, translations: null },
  { id: 148, name: 'Halber Wrap BBQ Beef', description: '', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-wrap-bbq-beef.jpg', popularity: 52, translations: null },
  { id: 149, name: 'Steaksandwich', description: 'mit Kräutercreme und Cheddar', category: 'SANDWICH', price: 7.38, cost: 2.95, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/steaksandwich-mit-kraeutercreme-und-cheddar.jpg', popularity: 51, translations: null },
  { id: 150, name: 'Roggensandwich mit Räucherlachs', description: 'Dillcreme, Gurke', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/halber-belegter-bagel-guacamole-hummus-lachs-caprese-2.jpg', popularity: 50, translations: null },
  { id: 151, name: 'Kalbssandwich mit Fenchel', description: 'und Orange', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: null, popularity: 99, translations: null },
  { id: 152, name: 'Currysandwich mit Chicken', description: 'und Sesamcreme', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: null, popularity: 98, translations: null },
  { id: 153, name: 'Clubsandwich', description: 'Huhn, Tomate, Bacon, Ei', category: 'SANDWICH', price: 6.96, cost: 2.78, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/clubsandwich-huhn-tomate-bacon-ei.jpg', popularity: 97, translations: null },
  { id: 154, name: 'Brotauswahl mit Dips', description: '', category: 'FINGERFOOD', price: 2.35, cost: 0.94, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/brotauswahl-mit-dips-eigen.jpg', popularity: 96, translations: null },
  { id: 155, name: 'Zucchini-Räucherlachs-Maki', description: '', category: 'FINGERFOOD', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: null, popularity: 95, translations: null },
  { id: 156, name: 'Partyschnitzelchen', description: '', category: 'FINGERFOOD', price: 7.06, cost: 2.82, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/partyschnitzelchen-eigen.jpg', popularity: 94, translations: null },
  { id: 157, name: 'Partyfrikadellen', description: '', category: 'FINGERFOOD', price: 4.60, cost: 1.84, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/partyfrikadellen-eigen.jpg', popularity: 93, translations: null },
  { id: 158, name: 'Garnele im Kartoffelspiralmantel', description: '', category: 'FINGERFOOD', price: 3.42, cost: 1.37, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/laugenkonfekt-schinken-kaese-brie-feige-kernschinken-gurke.jpg', popularity: 92, translations: null },
  { id: 159, name: 'Fingerfood-Paket 6 Teile p.P.', description: 'Auswahl der Küche', category: 'FINGERFOOD', price: 21.40, cost: 8.56, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fingerfood-paket-6-teile-p-p-auswahl-der-kueche.jpg', popularity: 91, translations: null },
  { id: 160, name: 'Panino Mailänder Salami', description: 'Rucola, Tomatenbutter', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/panino-mailaender-salami-rucola-tomatenbutter.jpg', popularity: 90, translations: null },
  { id: 161, name: 'Tramezzini Tomate, Mozzarella, Pesto', description: '', category: 'FINGERFOOD', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/tramezzini-tomate-mozzarella-pesto.jpg', popularity: 89, translations: null },
  { id: 162, name: 'Laugenkonfekt', description: 'Schinken-Käse, Brie-Feige, Kernschinken-Gurke', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/laugenkonfekt-schinken-kaese-brie-feige-kernschinken-gurke.jpg', popularity: 88, translations: null },
  { id: 163, name: 'Kleine Quiche', description: 'veggie / Fleisch', category: 'FINGERFOOD', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/kleine-quiche-veggie-fleisch.jpg', popularity: 87, translations: null },
  { id: 164, name: 'Thunfisch trifft Wassermelone', description: 'japanische Mayonnaise', category: 'FINGERFOOD', price: 6.31, cost: 2.52, available: true, ingredients: [], allergens: [], image: null, popularity: 86, translations: null },
  { id: 165, name: 'Steinpilzcreme mit Trüffel', description: '', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mille-feuille-vom-gartengemuese.jpg', popularity: 85, translations: null },
  { id: 166, name: 'Roastbeef-Lolli im Kräutermantel', description: '', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/panino-mailaender-salami-rucola-tomatenbutter.jpg', popularity: 84, translations: null },
  { id: 167, name: 'Pulpo mit Granatapfelaroma', description: '', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: null, popularity: 83, translations: null },
  { id: 168, name: 'Praline vom Perlhuhn', description: 'auf Kraut und Rüben', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: null, popularity: 82, translations: null },
  { id: 169, name: 'Neue Kartoffeln mit Schmand und Kaviar', description: '', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fingerfood-paket-6-teile-p-p-auswahl-der-kueche-2.jpg', popularity: 81, translations: null },
  { id: 170, name: 'Mini Hamburger', description: 'Beef, Classic & Cheese', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mini-hamburger-beef-classic-cheese.jpg', popularity: 80, translations: null },
  { id: 171, name: 'Mille Feuille vom Gartengemüse', description: '', category: 'FINGERFOOD', price: 5.24, cost: 2.10, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/mille-feuille-vom-gartengemuese.jpg', popularity: 79, translations: null },
  { id: 172, name: 'Lammcube mit Thymiangelee', description: 'und Röstbrot', category: 'FINGERFOOD', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lc-bruschetta-platte.jpg', popularity: 78, translations: null },
  { id: 173, name: 'Koreanischer Schweinebauch mit Kimchi', description: 'und Reispapier', category: 'FINGERFOOD', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: null, popularity: 77, translations: null },
  { id: 174, name: 'Kokosbällchen von der Süßwassergarnele', description: '', category: 'FINGERFOOD', price: 4.17, cost: 1.67, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/cous-cous-baellchen-in-panko-mit-harissa-2.jpg', popularity: 76, translations: null },
  { id: 175, name: 'Garnele mit Yuzu und Schaumbrot', description: '', category: 'FINGERFOOD', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fingerfood-paket-6-teile-p-p-auswahl-der-kueche.jpg', popularity: 75, translations: null },
  { id: 176, name: 'Cous-Cous-Bällchen in Panko mit Harissa', description: '', category: 'FINGERFOOD', price: 4.82, cost: 1.93, available: true, ingredients: [], allergens: [], image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/cous-cous-baellchen-in-panko-mit-harissa.jpg', popularity: 74, translations: null },
];

const DEMO_SERVICES = [
  { id: 1, name: 'Hochzeit', nameDe: 'Hochzeit', occasion: 'BOTH' as const, description: 'Kompletter Catering-Service für Ihre Hochzeit', descriptionDe: 'Kompletter Catering-Service für Ihre Hochzeit', image: null, isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: 2, name: 'Firmenveranstaltung', nameDe: 'Firmenveranstaltung', occasion: 'BUSINESS' as const, description: 'Business Lunch, Seminare und Firmenevents', descriptionDe: 'Business Lunch, Seminare und Firmenevents', image: null, isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: 3, name: 'Private Feier', nameDe: 'Private Feier', occasion: 'PRIVATE' as const, description: 'Geburtstage, Jubiläen und Familienfeiern', descriptionDe: 'Geburtstage, Jubiläen und Familienfeiern', image: null, isActive: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
];

const DEMO_MENUS = [
  {
    id: 1, name: 'Dinner-Buffet VIP', description: 'Unser Premium-Buffet für besondere Anlässe',
    isActive: true, price: 41.65, image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/dinner-buffet-vip.jpg', minPeople: 20,
    steps: [{ label: 'Vorspeise', included: 2 }, { label: 'Hauptgang', included: 2 }, { label: 'Dessert', included: 2 }, { label: 'Getränke', included: 1 }],
    menuProducts: [
      { id: 1, menuId: 1, productId: 113, product: DEMO_PRODUCTS[112] },
      { id: 2, menuId: 1, productId: 106, product: DEMO_PRODUCTS[105] },
      { id: 3, menuId: 1, productId: 82, product: DEMO_PRODUCTS[81] },
      { id: 4, menuId: 1, productId: 85, product: DEMO_PRODUCTS[84] },
      { id: 5, menuId: 1, productId: 33, product: DEMO_PRODUCTS[32] },
      { id: 6, menuId: 1, productId: 39, product: DEMO_PRODUCTS[38] },
    ],
    menuServices: [{ id: 1, menuId: 1, serviceId: 1, service: DEMO_SERVICES[0] }],
  },
  {
    id: 2, name: 'Business Lunch', description: 'Professionelles Mittagsmenü für Firmenkunden',
    isActive: true, price: 27.71, image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/lunch-menue-fleisch-gericht-mini-dessert.jpg', minPeople: 10,
    steps: [{ label: 'Hauptgang', included: 1 }, { label: 'Dessert', included: 1 }],
    menuProducts: [
      { id: 7, menuId: 2, productId: 86, product: DEMO_PRODUCTS[85] },
      { id: 8, menuId: 2, productId: 41, product: DEMO_PRODUCTS[40] },
    ],
    menuServices: [{ id: 2, menuId: 2, serviceId: 2, service: DEMO_SERVICES[1] }],
  },
  {
    id: 3, name: 'Fingerfood Empfang', description: 'Elegante Häppchen für Cocktail-Empfänge',
    isActive: true, price: 21.40, image: 'https://cdn.shopify.com/s/files/1/1111/3490/0615/files/fingerfood-paket-6-teile-p-p-auswahl-der-kueche.jpg', minPeople: 30,
    steps: [{ label: 'Fingerfood', included: 6 }, { label: 'Getränke', included: 2 }],
    menuProducts: [
      { id: 9, menuId: 3, productId: 159, product: DEMO_PRODUCTS[158] },
      { id: 10, menuId: 3, productId: 170, product: DEMO_PRODUCTS[169] },
      { id: 11, menuId: 3, productId: 162, product: DEMO_PRODUCTS[161] },
      { id: 12, menuId: 3, productId: 12, product: DEMO_PRODUCTS[11] },
    ],
    menuServices: [{ id: 3, menuId: 3, serviceId: 3, service: DEMO_SERVICES[2] }],
  },
];

const DEMO_ACCESSORIES = [
  { id: 1, name: 'Stehtisch mit Husse', description: 'Eleganter Stehtisch mit weißer Husse', price: 17.73, quantityMode: 'FIXED', isActive: true },
  { id: 2, name: 'Bankettstuhl', description: 'Komfortabler Bankettstuhl', price: 5.83, quantityMode: 'GUEST_COUNT', isActive: true },
  { id: 3, name: 'Beschilderung der Speisen', description: 'Professionelle Beschriftung aller Gerichte', price: 5.95, quantityMode: 'FIXED', isActive: true },
];

const DEMO_ORDERS = [
  {
    id: 1001, orderNumber: 'LC-2026-001', status: 'CONFIRMED',
    customerName: 'Julia Schneider', customerEmail: 'julia@example.com', customerPhone: '+49 201 123 456',
    eventType: 'Hochzeit', eventDate: '2026-12-20T18:00:00Z', guestCount: 120,
    deliveryAddress: 'Rüttenscheider Str. 42, 45128 Essen',
    menu: { id: 1, name: 'Dinner-Buffet VIP' },
    items: [
      { productId: 52, name: 'Dinner-Buffet VIP', quantity: 120, unitPrice: 41.65 },
      { productId: 1, name: 'Servicekraft pro Stunde', quantity: 6, unitPrice: 38.08 },
    ],
    accessories: [
      { id: 2, name: 'Bankettstuhl', quantity: 120, unitPrice: 5.83 },
      { id: 3, name: 'Beschilderung der Speisen', quantity: 1, unitPrice: 5.95 },
    ],
    subtotal: 5903.45, vatRate: 0.19, vatAmount: 1121.66, total: 7025.11,
    paymentMethod: 'INVOICE', paymentStatus: 'PAID',
    createdAt: '2026-11-15T10:30:00Z', updatedAt: '2026-11-16T14:00:00Z',
    notes: 'Elegante Hochzeitsfeier im Grünen',
  },
  {
    id: 1002, orderNumber: 'LC-2026-002', status: 'PENDING',
    customerName: 'Thomas Müller', customerEmail: 'thomas.m@example.com', customerPhone: '+49 201 987 654',
    eventType: 'Firmenveranstaltung', eventDate: '2026-12-15T12:00:00Z', guestCount: 60,
    deliveryAddress: 'Alfredstr. 10, 45127 Essen',
    menu: { id: 2, name: 'Business Lunch' },
    items: [
      { productId: 65, name: 'Lunch-Menü Fleisch', quantity: 60, unitPrice: 27.71 },
    ],
    accessories: [
      { id: 1, name: 'Stehtisch mit Husse', quantity: 8, unitPrice: 17.73 },
    ],
    subtotal: 1804.44, vatRate: 0.19, vatAmount: 342.84, total: 2147.28,
    paymentMethod: 'INVOICE', paymentStatus: 'PENDING',
    createdAt: '2026-11-28T09:15:00Z', updatedAt: '2026-11-28T09:15:00Z',
    notes: 'Jahresabschluss-Meeting mit Mittagessen',
  },
  {
    id: 1003, orderNumber: 'LC-2026-003', status: 'CONFIRMED',
    customerName: 'Sophia Weber', customerEmail: 'sophia.w@example.com', customerPhone: '+49 201 456 789',
    eventType: 'Private Feier', eventDate: '2026-12-31T20:00:00Z', guestCount: 40,
    deliveryAddress: 'Werden, 45239 Essen',
    menu: { id: 3, name: 'Fingerfood Empfang' },
    items: [
      { productId: 159, name: 'Fingerfood-Paket 6 Teile p.P.', quantity: 40, unitPrice: 21.40 },
      { productId: 12, name: 'Alkoholfreie Getränkepauschale', quantity: 40, unitPrice: 13.09 },
    ],
    accessories: [
      { id: 1, name: 'Stehtisch mit Husse', quantity: 6, unitPrice: 17.73 },
    ],
    subtotal: 1486.98, vatRate: 0.19, vatAmount: 282.53, total: 1769.51,
    paymentMethod: 'BANK_TRANSFER', paymentStatus: 'PAID',
    createdAt: '2026-11-20T16:45:00Z', updatedAt: '2026-11-22T11:00:00Z',
    notes: 'Silvesterfeier — Fingerfood und Getränke',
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
        if (path[1] === 'me') return json({ id: 1, email: 'info@la-cannelle.de', name: 'Admin', role: 'ADMIN', roleName: 'Administrator', isOwner: true, permissions: [] });
        if (path[1] === 'members') return json([{ id: 1, email: 'info@la-cannelle.de', firstName: 'Admin', lastName: 'La Cannelle', role: 'ADMIN', isActive: true, lastLoginAt: new Date().toISOString(), createdAt: '2026-01-01', roleId: null, teamRole: null, permissions: [] }]);
        if (path[1] === 'roles') return json([]);
        if (path[1] === 'invites') return json([]);
        if (path[1] === 'audit') return json([]);
        if (path[1] === 'catalogue') return json({ resources: [], actions: [] });
        return json(null);
      case 'dashboard':
        return json({ orders: { total: 3, pending: 1, confirmed: 2, completed: 0 }, revenue: { today: 1769.51, week: 7025.11, month: 10941.90, growth: 15.2 }, todaysEvents: [{ id: 'LC-2026-003', client: 'Sophia Weber', time: '20:00', guests: 40, status: 'confirmed' }], recentOrders: [{ id: 'LC-2026-001', client: 'Julia Schneider', amount: 7025.11, status: 'paid', date: '2026-11-28' }, { id: 'LC-2026-002', client: 'Thomas Müller', amount: 2147.28, status: 'pending', date: '2026-11-30' }, { id: 'LC-2026-003', client: 'Sophia Weber', amount: 1769.51, status: 'paid', date: '2026-12-01' }] });
      case 'todos':
        return json([{ id: 1, text: 'Bestellung LC-2026-002 bestätigen', completed: false }, { id: 2, text: 'Angebot Hochzeit März erstellen', completed: false }, { id: 3, text: 'Speisekarte Frühling aktualisieren', completed: true }]);
    }
  }

  if (method === 'POST' && route === 'orders') {
    return json({ id: 1, status: 'PENDING', message: 'Bestellung eingegangen (Demo-Modus)' });
  }

  if (method === 'POST' && route === 'contact') {
    return json({ success: true, message: 'Nachricht erhalten (Demo-Modus)' });
  }

  if (route === 'todos') {
    if (method === 'POST') return json({ id: Date.now(), text: 'Neue Aufgabe', completed: false });
    if (method === 'PUT' || method === 'PATCH') return json({ id: Number(path[1]) || 1, text: 'Aufgabe erledigt', completed: true });
    if (method === 'DELETE') return json({ deleted: true });
  }

  return NextResponse.json(
    { error: 'Demo-Endpunkt — vollständiges Backend nicht verbunden' },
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
