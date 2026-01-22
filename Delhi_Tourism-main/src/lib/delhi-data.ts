import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const imageMap = new Map<string, ImagePlaceholder>(PlaceHolderImages.map((img) => [img.id, img]));

export const navLinks = [
  { name: 'Attractions', href: '#attractions' },
  { name: 'Cuisine', href: '#cuisine' },
  { name: 'Heritage', href: '#heritage' },
  { name: 'Shopping', href: '#shopping' },
  { name: 'Chaats', href: '#chaats' },
  { name: 'Guide', href: '#guide' },
  { name: 'AI Planner', href: '#ai-planner' },
];

export const heroSlides = [
  {
    id: 'slide1',
    title: 'The Heart of India',
    subtitle: 'Timeless Majesty, Modern Beat',
    image: imageMap.get('hero-india-gate')!,
  },
  {
    id: 'slide2',
    title: 'A Legacy in Stone',
    subtitle: 'Whispers of a Glorious Past',
    image: imageMap.get('hero-qutub-minar')!,
  },
  {
    id: 'slide3',
    title: 'Sanctuary of Serenity',
    subtitle: 'Where Faith and Beauty Converge',
    image: imageMap.get('hero-lotus-temple')!,
  },
];

export const attractions = [
  {
    id: 'red-fort',
    title: 'Red Fort',
    description: "A historical fort in Old Delhi that served as the main residence of the Mughal Emperors. Its walls, built from red sandstone, are a testament to the grandeur of Mughal architecture.",
    image: imageMap.get('attraction-red-fort')!,
  },
  {
    id: 'humayuns-tomb',
    title: "Humayun's Tomb",
    description: "The tomb of the Mughal Emperor Humayun, this stunning piece of architecture was the first garden-tomb on the Indian subcontinent. It inspired several major architectural innovations, including the Taj Mahal.",
    image: imageMap.get('attraction-humayuns-tomb')!,
  },
  {
    id: 'lodhi-garden',
    title: 'Lodhi Garden',
    description: "A city park containing the tombs of Sayyid and Lodhi rulers. It's a serene escape from the city's hustle, perfect for morning walks and historical exploration.",
    image: imageMap.get('attraction-lodhi-garden')!,
  },
  {
    id: 'india-gate',
    title: 'India Gate',
    description: "An iconic war memorial standing tall in the heart of New Delhi. The All India War Memorial Arch is a prominent landmark and a place of national pride.",
    image: imageMap.get('attraction-india-gate')!,
  },
  {
    id: 'jama-masjid',
    title: 'Jama Masjid',
    description: "One of the largest mosques in India, built by Mughal emperor Shah Jahan. Its grand courtyard can hold more than 25,000 devotees.",
    image: imageMap.get('attraction-jama-masjid')!,
  },
  {
    id: 'akshardham-temple',
    title: 'Akshardham Temple',
    description: "A sprawling spiritual-cultural complex that displays millennia of traditional and modern Hindu culture, spirituality, and architecture.",
    image: imageMap.get('attraction-akshardham')!,
  },
];

export const culinaryDelights = [
  {
    id: 'chole-bhature',
    title: 'Chole Bhature',
    description: "A classic Punjabi dish, this combination of spicy chickpeas and fluffy fried bread is a breakfast favorite for many Delhiites.",
    image: imageMap.get('culinary-chole-bhature')!,
  },
  {
    id: 'butter-chicken',
    title: 'Butter Chicken',
    description: "An iconic dish with roots in Delhi, featuring tender chicken in a mildly spiced, creamy tomato sauce. A must-try for any visitor.",
    image: imageMap.get('culinary-butter-chicken')!,
  },
  {
    id: 'biryani',
    title: 'Delhi-style Biryani',
    description: "Aromatic basmati rice cooked with meat and a unique blend of spices, offering a less fiery but equally flavorful alternative to its Hyderabadi cousin.",
    image: imageMap.get('culinary-biryani')!,
  },
  {
    id: 'kebabs',
    title: 'Kebabs',
    description: "Succulent and smoky, Delhi's kebabs are legendary. From Seekh Kebabs to Galouti Kebabs, these minced meat delicacies are grilled to perfection.",
    image: imageMap.get('culinary-kebab')!,
  },
  {
    id: 'parathas',
    title: 'Parathas',
    description: "Head to Old Delhi's Parathewali Gali for a mind-boggling variety of stuffed, deep-fried flatbreads, from potato and cauliflower to sweet-stuffed options.",
    image: imageMap.get('culinary-paratha')!,
  },
  {
    id: 'jalebi',
    title: 'Jalebi with Rabri',
    description: "A sweet indulgence of crispy, syrup-soaked spirals (Jalebi) often paired with thickened, sweetened milk (Rabri). A classic dessert found in Old Delhi.",
    image: imageMap.get('culinary-jalebi')!,
  },
];

export const heritageInfo = {
  mughal: {
    title: "Mughal Influence",
    content: "The Mughals left an indelible mark on Delhi, making it their capital and adorning it with magnificent forts, tombs, and mosques. Shahjahanabad, now Old Delhi, is a living museum of this era, with its narrow lanes, bustling bazaars, and architectural marvels like the Red Fort and Jama Masjid. The cuisine, language, and culture of Delhi still echo the grandeur of the Mughal court."
  },
  colonial: {
    title: "Colonial Architecture",
    content: "When the British shifted their capital from Calcutta to Delhi in 1911, they built New Delhi, a city of wide avenues, grand buildings, and lush gardens. Designed by Edwin Lutyens and Herbert Baker, this part of the city showcases a unique blend of Western and Indian styles. Landmarks like Rashtrapati Bhavan, India Gate, and Connaught Place define the architectural landscape of Lutyens' Delhi."
  }
};

export const shoppingDestinations = [
  {
    id: 'chandni-chowk',
    title: 'Chandni Chowk',
    description: 'One of the oldest and busiest markets in Old Delhi. Navigate its chaotic lanes to find everything from wedding lehengas and spices to electronics and street food.',
    image: imageMap.get('shopping-chandni-chowk')!,
  },
  {
    id: 'connaught-place',
    title: 'Connaught Place',
    description: 'A shoppers paradise with a colonial-era Georgian-style design. It houses international brands, boutiques, and a plethora of restaurants and cafes.',
    image: imageMap.get('shopping-connaught-place')!,
  },
  {
    id: 'dilli-haat',
    title: 'Dilli Haat',
    description: 'An open-air food plaza and craft bazaar. It offers a glimpse into the cultural traditions of India with artisans and food from various states.',
    image: imageMap.get('shopping-dilli-haat')!,
  },
];

export const chaatsOfDelhi = [
  {
    id: 'gol-gappe',
    title: 'Gol Gappe',
    description: "Also known as Pani Puri, these are small, hollow, crispy balls filled with a spicy mixture of potato, chickpeas, and tamarind-infused water. An explosion of flavor in every bite.",
    image: imageMap.get('chaat-gol-gappe')!,
  },
  {
    id: 'aloo-tikki',
    title: 'Aloo Tikki',
    description: "Spiced potato patties, shallow-fried until crisp, and then topped with yogurt, tamarind and mint chutneys, and spices. A hearty and satisfying snack.",
    image: imageMap.get('chaat-aloo-tikki')!,
  },
  {
    id: 'papri-chaat',
    title: 'Papri Chaat',
    description: "A delightful mix of crispy flour wafers (papri), boiled potatoes, chickpeas, yogurt, and various chutneys. It’s a perfect blend of sweet, spicy, and tangy flavors.",
    image: imageMap.get('chaat-papri-chaat')!,
  },
  {
    id: 'dahi-bhalla',
    title: 'Dahi Bhalla',
    description: "Soft lentil dumplings soaked in creamy, sweetened yogurt and topped with sweet and spicy chutneys. A cool and refreshing chaat, perfect for any time of the day.",
    image: imageMap.get('chaat-dahi-bhalla')!,
  },
];

export const travelGuide = {
  bestTime: {
    title: "Best Time to Visit",
    content: "The best time to visit Delhi is from October to March when the weather is pleasant and ideal for sightseeing. The summers (April to July) are extremely hot, and the monsoon season (August to September) brings humidity and rain."
  },
  safety: {
    title: "Safety Tips",
    points: [
        "Be aware of your surroundings, especially in crowded markets and on public transport.",
        "Avoid traveling alone in unfamiliar or poorly lit areas at night.",
        "Drink only bottled or filtered water and be cautious with street food from vendors without a good reputation.",
        "Keep your valuables secure and out of sight to prevent pickpocketing.",
        "Use official, pre-paid taxi or ride-hailing services like Uber/Ola, especially from the airport.",
        "Dress modestly, particularly when visiting religious sites, to respect local culture."
      ]
  }
};
