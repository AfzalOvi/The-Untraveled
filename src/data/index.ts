export type Destination = {
  id: string;
  title: string;
  region: string;
  hook: string;
  image: string;
  category: "Middle East" | "Asia" | "Africa" | "Special Journeys";
  featured?: boolean;
};

export type Video = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  label: string;
  duration: string;
  youtubeUrl: string;
  featured?: boolean;
};

export type GalleryItem = {
  id: string;
  image: string;
  destination: string;
  mood: string;
  phrase: string;
  span?: "tall" | "wide" | "normal";
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  location: string;
  avatar: string;
};

export const destinations: Destination[] = [
  {
    id: "jeddah",
    title: "Jeddah",
    region: "Saudi Arabia",
    hook: "Where ancient coral architecture meets a glittering modern skyline by the sea.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop",
    category: "Middle East",
    featured: true,
  },
  {
    id: "taif",
    title: "Taif",
    region: "Saudi Arabia",
    hook: "A city of roses hidden high in the mountains, cooled by clouds and ancient trade.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80&auto=format&fit=crop",
    category: "Middle East",
  },
  {
    id: "cairo",
    title: "Cairo",
    region: "Egypt",
    hook: "Seven thousand years of history written in stone, dust, and the eternal Nile.",
    image:
      "https://images.unsplash.com/photo-1539768942893-daf4f7777c1e?w=900&q=80&auto=format&fit=crop",
    category: "Africa",
  },
  {
    id: "giza",
    title: "Giza",
    region: "Egypt",
    hook: "Standing before the pyramids, you feel the weight of eternity on your shoulders.",
    image:
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=900&q=80&auto=format&fit=crop",
    category: "Africa",
  },
  {
    id: "jabal-al-noor",
    title: "Jabal Al Noor",
    region: "Mecca, Saudi Arabia",
    hook: "A mountain that holds the beginning of a message that changed the world forever.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&q=80&auto=format&fit=crop",
    category: "Special Journeys",
    featured: true,
  },
  {
    id: "red-sea",
    title: "The Red Sea",
    region: "Saudi Arabia",
    hook: "Crystal waters hiding coral kingdoms that most of the world has never seen.",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=900&q=80&auto=format&fit=crop",
    category: "Middle East",
  },
];

export const videos: Video[] = [
  {
    id: "v1",
    title: "Lost in Jeddah: Old City & Corniche at Night",
    description:
      "Walking through Al-Balad's coral houses and watching Jeddah transform under the night lights — a city of contrasts and quiet magic.",
    thumbnail:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80&auto=format&fit=crop",
    label: "Cinematic Journey",
    duration: "18:42",
    youtubeUrl: "https://www.youtube.com/@theuntraveledroads",
    featured: true,
  },
  {
    id: "v2",
    title: "Climbing Jabal Al Noor — A Journey Through History",
    description:
      "The hike that silences everything. This mountain holds a story that reshaped civilization, and I wanted to feel every step of it.",
    thumbnail:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&auto=format&fit=crop",
    label: "Special Journey",
    duration: "22:15",
    youtubeUrl: "https://www.youtube.com/@theuntraveledroads",
  },
  {
    id: "v3",
    title: "Giza at Sunrise: The Pyramids Before the Crowds",
    description:
      "I arrived before dawn to watch the sun rise over the pyramids alone. No tourists, no noise — just ancient stone and golden light.",
    thumbnail:
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80&auto=format&fit=crop",
    label: "Hidden Places",
    duration: "15:30",
    youtubeUrl: "https://www.youtube.com/@theuntraveledroads",
  },
  {
    id: "v4",
    title: "Diving the Untouched Red Sea Reefs",
    description:
      "Beneath the surface of the Red Sea lies a world that very few have witnessed. This is one of the most biodiverse marine environments on earth.",
    thumbnail:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80&auto=format&fit=crop",
    label: "Travel Stories",
    duration: "20:08",
    youtubeUrl: "https://www.youtube.com/@theuntraveledroads",
  },
  {
    id: "v5",
    title: "Taif: Saudi Arabia's Secret Mountain City",
    description:
      "Most people fly over Taif on their way to Mecca. I decided to stop and stay — and discovered a place that felt like a well-kept secret.",
    thumbnail:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop",
    label: "Hidden Places",
    duration: "17:55",
    youtubeUrl: "https://www.youtube.com/@theuntraveledroads",
  },
  {
    id: "v6",
    title: "Wandering Cairo: Street Life, Food & the Old City",
    description:
      "Cairo overwhelms you at first. Then it draws you in completely. I spent three days getting intentionally lost — and found something unforgettable.",
    thumbnail:
      "https://images.unsplash.com/photo-1539768942893-daf4f7777c1e?w=800&q=80&auto=format&fit=crop",
    label: "Latest Vlogs",
    duration: "24:10",
    youtubeUrl: "https://www.youtube.com/@theuntraveledroads",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format&fit=crop",
    destination: "The Mountains",
    mood: "Stillness",
    phrase: "Where silence becomes the loudest sound.",
    span: "tall",
  },
  {
    id: "g2",
    image:
      "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80&auto=format&fit=crop",
    destination: "Giza, Egypt",
    mood: "Eternity",
    phrase: "Built for the ages, witnessed by generations.",
    span: "normal",
  },
  {
    id: "g3",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop",
    destination: "The Red Sea",
    mood: "Clarity",
    phrase: "A mirror between two worlds.",
    span: "normal",
  },
  {
    id: "g4",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80&auto=format&fit=crop",
    destination: "Misty Forest",
    mood: "Mystery",
    phrase: "The forest keeps its secrets well.",
    span: "tall",
  },
  {
    id: "g5",
    image:
      "https://images.unsplash.com/photo-1518098268026-4462afb61c3f?w=800&q=80&auto=format&fit=crop",
    destination: "Desert Dunes",
    mood: "Vastness",
    phrase: "Every grain of sand has a story.",
    span: "normal",
  },
  {
    id: "g6",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80&auto=format&fit=crop",
    destination: "City at Night",
    mood: "Energy",
    phrase: "Cities never sleep; they only dream differently.",
    span: "normal",
  },
  {
    id: "g7",
    image:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&q=80&auto=format&fit=crop",
    destination: "Ancient Architecture",
    mood: "Heritage",
    phrase: "Stone remembers what time forgets.",
    span: "normal",
  },
  {
    id: "g8",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80&auto=format&fit=crop",
    destination: "Mountain Pass",
    mood: "Journey",
    phrase: "The road ahead is worth every step.",
    span: "tall",
  },
  {
    id: "g9",
    image:
      "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=800&q=80&auto=format&fit=crop",
    destination: "The Untraveled Path",
    mood: "Discovery",
    phrase: "Turn the lens on what others overlook.",
    span: "normal",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Watching The Untraveled feels like traveling yourself. The way light is captured, the quiet storytelling — I've never felt more connected to a place I've never been. The Jeddah series made me book a flight the next morning.",
    name: "Layla Al-Rashidi",
    location: "Dubai, UAE",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b7c5?w=100&q=80&auto=format&fit=crop&crop=face",
  },
  {
    id: "t2",
    quote:
      "There's an emotional depth in these vlogs that most travel channels never reach. Every frame feels intentional. The Giza sunrise video was genuinely one of the most beautiful pieces of travel content I've ever experienced.",
    name: "Marcus Osei",
    location: "London, UK",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format&fit=crop&crop=face",
  },
  {
    id: "t3",
    quote:
      "I showed the Red Sea diving vlog to my whole family. We sat in silence for 20 minutes after it ended. This is documentary-level storytelling — it makes you feel like you were actually there, breathing that salty air.",
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80&auto=format&fit=crop&crop=face",
  },
];

export const stats = [
  { label: "Destinations Explored", value: "15+", icon: "MapPin" },
  { label: "Vlogs Published", value: "50+", icon: "Video" },
  { label: "Cinematic Stories", value: "200+", icon: "Film" },
  { label: "Growing Community", value: "10K+", icon: "Users" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Destinations", href: "#destinations" },
  { label: "Videos", href: "#videos" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
