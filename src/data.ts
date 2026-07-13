import { Product, CustomerReview, FAQItem, GiftRecipient } from './types';

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'barnaby-bear',
    name: 'Barnaby Bear',
    price: 29.00,
    rating: 4.9,
    reviewsCount: 142,
    description: 'A classic, velvety brown teddy bear with a elegant cream bow.',
    longDescription: 'Barnaby is our flagship teddy bear, designed with ultra-premium plush fur that is incredibly soft to the touch. With his comforting hand-stitched smile and weighted bottom, he sits beautifully on any shelf or bed, always ready to deliver a perfect, warm bear hug.',
    category: 'Teddy Bears',
    image: 'https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    isNewArrival: false,
    tags: ['classic', 'cuddly', 'anniversary', 'premium'],
    dimensions: '12" H x 9" W x 8" D',
    materials: 'High-density premium polyester fibers, recycled PET filler pellets.',
    careInstructions: 'Machine wash delicate cycle in a mesh laundry bag, air dry only.',
    ageRecommendation: 'Safe for all ages (0+)'
  },
  {
    id: 'bramble-bunny',
    name: 'Bramble Bunny',
    price: 27.00,
    rating: 4.9,
    reviewsCount: 118,
    description: 'A floppy-eared soft pink rabbit with a cute cotton tail.',
    longDescription: 'Bramble Bunny features extra-long, velvety-soft floppy ears that are perfect for soothing little hands. Crafted in a delicate pastel pink shade with a fluffy cloud-like cotton tail, Bramble is the ultimate sleeping companion for children and a whimsical room decor piece.',
    category: 'Animal Plushies',
    image: '/src/assets/images/stufftoys_bunny_1783954666240.jpg',
    isBestSeller: true,
    isNewArrival: false,
    tags: ['bunny', 'pastel', 'baby-shower', 'soothing'],
    dimensions: '14" H (excluding ears) x 7" W x 6" D',
    materials: 'Hypoallergenic super-soft spandex plush fabric, pure cotton stuffing.',
    careInstructions: 'Surface clean with cold damp cloth; do not submerge fully in water.',
    ageRecommendation: 'Safe for all ages (0+)'
  },
  {
    id: 'sir-reginald-koala',
    name: 'Sir Reginald Koala',
    price: 38.00,
    rating: 4.9,
    reviewsCount: 94,
    description: 'A dapper grey koala plush wearing a tiny knit green scarf.',
    longDescription: 'Sir Reginald Koala is a dapper gentleman from down under, sporting an exclusively hand-knit, forest-green winter scarf. This limited edition companion has extra fluffy white ears and is crafted with double-layered ultra-soft charcoal fleece, offering a heavier and more premium sensory feel.',
    category: 'Limited Edition',
    image: '/src/assets/images/stufftoys_koala_1783954691976.jpg',
    isBestSeller: true,
    isNewArrival: true,
    tags: ['dapper', 'winter', 'limited', 'collectible'],
    dimensions: '11" H x 10" W x 9" D',
    materials: 'Premium charcoal polar fleece, hand-knitted acrylic scarf yarn.',
    careInstructions: 'Remove scarf before washing. Hand wash koala with mild detergent.',
    ageRecommendation: '3+ Years'
  },
  {
    id: 'pip-penguin',
    name: 'Pip the Penguin',
    price: 24.00,
    rating: 4.8,
    reviewsCount: 76,
    description: 'A round, chubby baby penguin with soft grey and white feathers.',
    longDescription: 'Pip is the roundest penguin in the southern hemisphere! Shaped like a little egg, his body is covered in a specialized fuzzy dual-tone textured plush that mimics the soft downy feathers of a baby penguin chick. His small orange beak and adorable flippers make him irresistible.',
    category: 'Animal Plushies',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: true,
    tags: ['round', 'sea', 'winter', 'cute'],
    dimensions: '9" H x 9" W x 8" D',
    materials: 'Textured feather-plush microfiber, safety-locked plastic eyes.',
    careInstructions: 'Machine wash cold on gentle, tumble dry low heat for fluffy feathers.',
    ageRecommendation: '6+ Months'
  },
  {
    id: 'sleepy-sheep',
    name: 'Sleepy Sheep',
    price: 22.00,
    rating: 4.9,
    reviewsCount: 165,
    description: 'An ultra-soft, cloud-like white sheep with embroidered eyes.',
    longDescription: 'Sleepy Sheep is designed specifically for deep slumber. With a body made of high-loft boucle plush fabric that feels like a real cloud, and fully embroidered features to ensure absolute safety for newborns, this gentle companion helps soothe infants during naptime.',
    category: 'Baby Plushies',
    image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    isNewArrival: false,
    tags: ['baby', 'sleeping', 'embroidered', 'organic'],
    dimensions: '10" H x 8" W x 7" D',
    materials: '100% Organic cotton boucle plush, certified non-toxic polyester fill.',
    careInstructions: 'Machine wash hot (safe up to 60°C) to maintain peak hygiene.',
    ageRecommendation: 'Safe for all ages (0+)'
  },
  {
    id: 'dexter-dino',
    name: 'Dexter the Dinosaur',
    price: 28.00,
    rating: 4.8,
    reviewsCount: 88,
    description: 'A friendly baby blue triceratops with soft squishy horns.',
    longDescription: 'Dexter is the friendliest dinosaur you will ever meet! Rendered in a stunning baby blue shade with three creamy squishy horns and a detailed frill, Dexter is engineered to be extremely flexible and crush-resistant, making him a perfect companion for energetic kids.',
    category: 'Fantasy Plushies',
    image: 'https://images.unsplash.com/photo-1534982841079-afde227ada8f?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: true,
    tags: ['dino', 'adventure', 'flexible', 'squishy'],
    dimensions: '13" H x 8" W x 11" D',
    materials: 'High-elasticity soft spandex, ultra-soft hollow conjugate fiberfill.',
    careInstructions: 'Wipe with mild soap and water, air dry in shade.',
    ageRecommendation: '1+ Years'
  },
  {
    id: 'luna-unicorn',
    name: 'Luna the Unicorn',
    price: 34.00,
    rating: 5.0,
    reviewsCount: 104,
    description: 'A magical lavender unicorn with a golden horn and pink mane.',
    longDescription: 'Luna is a pure fantasy dream. Her pastel lavender coat is paired with a hand-stitched metallic gold horn that is soft and completely bendable. Her mane and tail are made of fluffy pink wool plush that can be gently styled, adding an extra layer of creative, interactive play.',
    category: 'Fantasy Plushies',
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=600',
    isBestSeller: true,
    isNewArrival: false,
    tags: ['magic', 'fantasy', 'sparkle', 'gift'],
    dimensions: '12" H x 6" W x 10" D',
    materials: 'Velour plush body, gold foil woven fabric, faux-mohair yarn.',
    careInstructions: 'Surface spot clean only to protect metallic gold horn fabric.',
    ageRecommendation: '3+ Years'
  },
  {
    id: 'sprout-dragon',
    name: 'Sprout the Dragon',
    price: 32.00,
    rating: 4.9,
    reviewsCount: 62,
    description: 'A gentle sage green dragon with wings and tiny soft spikes.',
    longDescription: 'Sprout the Dragon disproves all scary dragon myths! In an elegant, neutral sage green tone, Sprout features cute, stubby wings, soft suedette spines down his back, and an adorable round belly. He is designed to inspire epic magical bedtime stories and dreams.',
    category: 'Fantasy Plushies',
    image: 'https://images.unsplash.com/photo-1608889174639-414d9f692481?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: false,
    tags: ['dragon', 'sage', 'fairytale', 'soft-wings'],
    dimensions: '11" H x 9" W x 12" D',
    materials: 'Short-pile crystal super-soft velvet, matte suedette fabric accents.',
    careInstructions: 'Hand wash cold, reshape and dry flat.',
    ageRecommendation: '2+ Years'
  },
  {
    id: 'milo-monkey',
    name: 'Milo the Monkey',
    price: 26.00,
    rating: 4.7,
    reviewsCount: 53,
    description: 'A cheeky, long-limbed monkey with an adorable embroidered smile.',
    longDescription: 'Milo the Monkey is ready to swing right into your heart. With Velcro patches on his hands, Milo can cling around necks, sit on shoulders, or hang playfully from curtains. His cheerful face and floppy limbs make him a hilarious and dynamic friend for creative roleplay.',
    category: 'Animal Plushies',
    image: 'https://images.unsplash.com/photo-1560008581-09826d1de6a6?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: false,
    tags: ['interactive', 'monkey', 'playful', 'hanging'],
    dimensions: '16" H (limbs extended) x 6" W x 5" D',
    materials: 'Short-pile velour, child-safe touch fasteners (Velcro).',
    careInstructions: 'Secure Velcro tabs before washing on gentle machine cycle.',
    ageRecommendation: '2+ Years'
  },
  {
    id: 'oliver-owl',
    name: 'Oliver the Owl',
    price: 25.00,
    rating: 4.6,
    reviewsCount: 47,
    description: 'A wise owl with intricate feathery textures and comforting eyes.',
    longDescription: 'Oliver the Owl is the ultimate reading-nook companion. Featuring multi-layered fabrics that resemble soft woodland feathers and intelligent, sleepy-lidded felt eyes, Oliver is stuffed firmly to stand tall on tables, shelves, or desks while keeping you cozy company.',
    category: 'Animal Plushies',
    image: 'https://images.unsplash.com/photo-1556012018-5094e3da95bf?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: false,
    tags: ['forest', 'reading-buddy', 'textured', 'autumn'],
    dimensions: '8" H x 7" W x 6" D',
    materials: 'Jacquard knit feather fabric, organic wool-felt accents.',
    careInstructions: 'Spot clean or dry clean only to maintain textured layered knit.',
    ageRecommendation: '3+ Years'
  },
  {
    id: 'pippin-piglet',
    name: 'Pippin the Piglet',
    price: 21.00,
    rating: 4.8,
    reviewsCount: 81,
    description: 'A soft, velvety pastel-pink piglet, perfect for newborn cuddles.',
    longDescription: 'Pippin the Piglet is a tiny bundle of pure bliss. Modeled after newborn piglets, he features a squishy button snout, tiny curly tail, and a baby-soft pink skin texture. Stuffed with lightweight feathersoft fibers, Pippin is exceptionally easy for infants to hold and snuggle.',
    category: 'Baby Plushies',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: true,
    tags: ['piglet', 'newborn', 'velvety', 'pink'],
    dimensions: '8" H x 6" W x 5" D',
    materials: 'Micro-velour ultra-stretch spandex fabric, premium hypoallergenic down-feel fill.',
    careInstructions: 'Machine wash warm, tumble dry on high heat to sanitize.',
    ageRecommendation: 'Safe for all ages (0+)'
  },
  {
    id: 'aria-cat',
    name: 'Aria the Angel Cat',
    price: 45.00,
    rating: 5.0,
    reviewsCount: 42,
    description: 'A collectible white kitten with silver wings and lavender bow.',
    longDescription: 'Aria the Angel Cat is a luxurious, limited-edition keepsake. Boasting silky, snow-white faux fur of the highest grade, a lavender silk collar, and stuffed wings stitched with metallic silver thread, Aria brings a breathtaking magical accent to nursery rooms and collector showcases.',
    category: 'Limited Edition',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600',
    isBestSeller: false,
    isNewArrival: false,
    tags: ['kitty', 'wings', 'premium', 'collectible'],
    dimensions: '10" H x 7" W x 8" D',
    materials: 'High-grade synthetic silk faux fur, silver-brocade wings, silk ribbon.',
    careInstructions: 'Do not submerge. Gently brush faux fur with fine-toothed pet comb.',
    ageRecommendation: '6+ Years (Collector item)'
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Sarah M.',
    rating: 5,
    comment: 'Barnaby Bear is even softer than I expected! He sits beautifully on my baby\'s nursery shelf and feels incredibly premium. StuffToys customer service was phenomenal too!',
    date: 'June 18, 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
    productName: 'Barnaby Bear'
  },
  {
    id: 'rev-2',
    name: 'David K.',
    rating: 5,
    comment: 'Bought Sir Reginald Koala as a gift for my teenage daughter who collects plushies. She absolutely loves the knitted green scarf and the heavier weight of the toy. It feels very high quality.',
    date: 'July 2, 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    productName: 'Sir Reginald Koala'
  },
  {
    id: 'rev-3',
    name: 'Elena R.',
    rating: 5,
    comment: 'The Sleepy Sheep is a absolute lifesaver. The organic materials put my mind at ease, and the fully embroidered face is safe for my newborn. He falls asleep with it every night.',
    date: 'May 14, 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
    productName: 'Sleepy Sheep'
  },
  {
    id: 'rev-4',
    name: 'James L.',
    rating: 4,
    comment: 'Awesome dinosaur plush! My toddler carries Dexter everywhere. He got dirty fast, but a quick spot cleaning with cold damp cloth made him look good as new. Highly recommended.',
    date: 'June 29, 2026',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
    productName: 'Dexter the Dinosaur'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Are your stuffed toys safe for newborns?',
    answer: 'Yes! All toys in our "Baby Plushies" collection (like Sleepy Sheep and Pippin Piglet) feature fully embroidered eyes, noses, and accessories with zero small parts or plastic clips, making them 100% safe for newborns. We recommend reading the age guidelines on individual product pages.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'What materials do you use for your plushies?',
    answer: 'We prioritize premium, hypoallergenic, and baby-safe materials. These include certified organic cotton boucle, crystal super-soft stretch spandex, and high-pile synthetic silk faux fur. Inside, we use recycled PET clean fibers and weighted non-toxic beads for sensory comfort.',
    category: 'Materials'
  },
  {
    id: 'faq-3',
    question: 'How do I clean my StuffToys plush companion?',
    answer: 'Most of our toys are machine-wash friendly! We recommend placing them inside a mesh laundry bag, washing on a delicate cold cycle, and air drying to preserve their fluffiness. For premium limited editions, metallic details, or faux fur (like Aria Angel Cat), spot cleaning with a damp cloth is recommended.',
    category: 'Materials'
  },
  {
    id: 'faq-4',
    question: 'Do you offer international shipping?',
    answer: 'Yes, we ship our cuddly companions worldwide! Standard domestic shipping is free on orders over $50. International shipping rates are calculated at checkout depending on the weight and destination country.',
    category: 'Shipping'
  },
  {
    id: 'faq-5',
    question: 'Can I add a personalized gift message to my order?',
    answer: 'Absolutely! During checkout, you can select the "Send as Gift" option. This allows you to add a custom printed card with a handwritten-style note, and we will package the plush in our signature StuffToys luxury cream drawstring gift pouch without pricing invoices.',
    category: 'Gifting'
  },
  {
    id: 'faq-6',
    question: 'What is your return policy?',
    answer: 'We want you to love your new cuddly friend! If you are not completely satisfied with your purchase, you can return any unused plushie in its original packaging with tags intact within 30 days of delivery for a full refund or exchange.',
    category: 'Orders'
  }
];

export const GIFT_RECIPIENTS: GiftRecipient[] = [
  {
    id: 'baby',
    name: 'Tiny Tots (0-2 years)',
    description: 'Embroidered, sensory-safe, organic companions for newborns and toddlers.',
    emoji: '👶',
    tags: ['baby', 'newborn', 'organic', 'soothing', 'embroidered']
  },
  {
    id: 'kids',
    name: 'Little Explorers (3-8 years)',
    description: 'Durable, colorful, and highly imaginative dinosaurs, unicorns, and dragons.',
    emoji: '🦖',
    tags: ['dino', 'magic', 'adventure', 'flexible', 'interactive']
  },
  {
    id: 'collectors',
    name: 'Avid Collectors (Teens & Adults)',
    description: 'High-detail, dapper limited editions and premium keepsakes.',
    emoji: '🎒',
    tags: ['limited', 'collectible', 'dapper', 'premium']
  },
  {
    id: 'partners',
    name: 'Warm Gestures (For Loved Ones)',
    description: 'Classic teddy bears and soft pink bunnies with heartfelt appeal.',
    emoji: '💖',
    tags: ['classic', 'cuddly', 'bunny', 'gift']
  }
];
