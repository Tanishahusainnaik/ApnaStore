UPDATE products SET image_url='https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&q=80' WHERE slug='tata-tea-gold-500g';
UPDATE products SET image_url='https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&q=80' WHERE slug='philips-air-fryer-hd9200';
UPDATE products SET image_url='https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80' WHERE slug='lg-1-5-ton-5-star-inverter-split-ac';
UPDATE products SET image_url='https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80' WHERE slug='tata-sampann-unpolished-toor-dal-1kg';

WITH c AS (SELECT slug, id FROM categories)
INSERT INTO products (slug, name, description, price_cents, image_url, category_id, stock, featured, active) VALUES
('vivo-y200-5g','vivo Y200 5G (Desert Gold, 128GB)','6.67" AMOLED, 50MP, 5000mAh',1899900,'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',(SELECT id FROM c WHERE slug='mobiles'),40,true,true),
('realme-narzo-70','realme Narzo 70 (Mythic Black, 128GB)','Dimensity 7050, 50MP camera',1599900,'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',(SELECT id FROM c WHERE slug='mobiles'),60,false,true),
('poco-x6-pro','POCO X6 Pro 5G (Yellow, 256GB)','Dimensity 8300 Ultra, 64MP',2699900,'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80',(SELECT id FROM c WHERE slug='mobiles'),30,true,true),
('nothing-phone-2a','Nothing Phone 2a (Milk, 128GB)','Glyph interface, 50MP dual',2349900,'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',(SELECT id FROM c WHERE slug='mobiles'),25,false,true),
('jbl-flip-6','JBL Flip 6 Bluetooth Speaker','Portable IP67 waterproof speaker',999900,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',(SELECT id FROM c WHERE slug='electronics'),50,false,true),
('boat-rockerz-450','boAt Rockerz 450 Wireless Headphones','15H playback, bluetooth 5.0',149900,'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80',(SELECT id FROM c WHERE slug='electronics'),120,true,true),
('noise-colorfit-pro','Noise ColorFit Pro 5 Smart Watch','1.85" display, BT calling',349900,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',(SELECT id FROM c WHERE slug='electronics'),80,true,true),
('hp-pavilion-15','HP Pavilion 15 Laptop (i5/16GB/512GB)','15.6" FHD, Windows 11',6999900,'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',(SELECT id FROM c WHERE slug='electronics'),15,true,true),
('women-anarkali-kurti','Women Anarkali Printed Kurti','Rayon flared kurti, festive wear',89900,'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80',(SELECT id FROM c WHERE slug='fashion'),100,false,true),
('men-formal-shirt','Men Slim Fit Formal Shirt','Cotton blend, full sleeves',79900,'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80',(SELECT id FROM c WHERE slug='fashion'),150,false,true),
('adidas-runfalcon','Adidas Runfalcon 3.0 Running Shoes','Lightweight mesh upper',379900,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',(SELECT id FROM c WHERE slug='fashion'),60,true,true),
('fastrack-watch','Fastrack Reflex Vox 2.0 Smartwatch','BT calling, 1.8" display',249900,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',(SELECT id FROM c WHERE slug='fashion'),90,false,true),
('cello-water-bottle','Cello H2O Bottle Set of 6 (1L)','BPA free, leak proof',49900,'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80',(SELECT id FROM c WHERE slug='home-kitchen'),200,false,true),
('butterfly-mixer','Butterfly Smart 750W Mixer Grinder','3 jars, stainless steel',329900,'https://images.unsplash.com/photo-1574484184081-afea8a62f9c0?w=800&q=80',(SELECT id FROM c WHERE slug='home-kitchen'),40,true,true),
('solimo-cookware','Solimo Non-stick Cookware Set (3 Pcs)','Induction base',179900,'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',(SELECT id FROM c WHERE slug='home-kitchen'),70,false,true),
('mamaearth-face-wash','Mamaearth Ubtan Face Wash 100ml','Turmeric & saffron, glow',29900,'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80',(SELECT id FROM c WHERE slug='beauty'),250,false,true),
('maybelline-mascara','Maybelline Colossal Kajal + Mascara','Smudge proof, 24H',39900,'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80',(SELECT id FROM c WHERE slug='beauty'),300,true,true),
('plum-serum','Plum 10% Niacinamide Face Serum','30ml, brightening',54900,'https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=800&q=80',(SELECT id FROM c WHERE slug='beauty'),140,true,true),
('havells-fan','Havells Ceiling Fan 1200mm','Decorative, 5 star rated',249900,'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?w=800&q=80',(SELECT id FROM c WHERE slug='appliances'),50,false,true),
('bajaj-iron','Bajaj Majesty DX 7 Dry Iron','1000W, non-stick',69900,'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&q=80',(SELECT id FROM c WHERE slug='appliances'),120,false,true),
('prestige-induction','Prestige PIC 20 Induction Cooktop','1600W, push button',229900,'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80',(SELECT id FROM c WHERE slug='appliances'),60,true,true),
('amul-butter','Amul Butter 500g','Pasteurised, salted',26500,'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=800&q=80',(SELECT id FROM c WHERE slug='grocery'),400,false,true),
('maggi-noodles','Maggi 2-Minute Noodles (Pack of 12)','Masala flavour',23900,'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800&q=80',(SELECT id FROM c WHERE slug='grocery'),500,true,true),
('parle-g','Parle-G Original Biscuits (Pack of 10)','Family pack',15000,'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80',(SELECT id FROM c WHERE slug='grocery'),600,false,true),
('alchemist-book','The Alchemist — Paulo Coelho','International bestseller',39900,'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80',(SELECT id FROM c WHERE slug='books'),300,true,true),
('ikigai-book','Ikigai — Hector Garcia','Japanese secret to long happy life',34900,'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',(SELECT id FROM c WHERE slug='books'),250,false,true),
('psychology-money','The Psychology of Money — Morgan Housel','Timeless lessons on wealth',32900,'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80',(SELECT id FROM c WHERE slug='books'),280,true,true)
ON CONFLICT (slug) DO NOTHING;