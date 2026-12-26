export const WHATSAPP = "2547119660796"; // replace with the business number, digits only
const commons = (f, w = 1800) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
const page = (f) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replaceAll(" ", "_"))}`;
const photo = (file, by) => ({ src: commons(file), page: page(file), by });

export const PHOTOS = {
  lions: photo("Lions Family Portrait Masai Mara.jpg", "Benh Lieu Song, CC BY-SA 3.0"),
  kili: photo("Kilimanjaro from Amboseli.jpg", "Sergey Pesterev, CC BY-SA 4.0"),
  elephants: photo("Elephants at Amboseli national park against Mount Kilimanjaro.jpg", "Amoghavarsha JS, CC BY-SA"),
  river: photo("Masai Mara National Reserve 20 - Mara river crossing.jpg", "Thomas Fuhrmann, CC BY-SA 4.0"),
};

export const WILD = [
  { img: PHOTOS.lions, name: "Sit with the pride", place: "Maasai Mara: golden grass, big cats, unhurried mornings" },
  { img: PHOTOS.river, name: "Hold your breath", place: "Mara River: where the great herds take the plunge" },
  { img: PHOTOS.elephants, name: "Walk among giants", place: "Amboseli: elephant families on the move" },
  { img: PHOTOS.kili, name: "Meet the mountain", place: "Kilimanjaro, seen at its grandest from Kenya" },
];

// SAMPLE rates in USD. Replace with real ones, then set SAMPLE_PRICES to false.
export const SAMPLE_PRICES = true;
export const PACKAGES = [
  { title: "Mara Big Cat Safari", days: "3 days, 2 nights", img: PHOTOS.lions, pps: 450, single: 90,
    text: "From Nairobi across the Rift Valley to lion country, with game drives at first and last light.",
    includes: ["Return road transport from Nairobi", "Full board tented camp", "Game drives with a driver-guide"] },
  { title: "Amboseli Elephant Escape", days: "2 days, 1 night", img: PHOTOS.elephants, pps: 320, single: 60,
    text: "A short break for big tuskers and, on clear mornings, the snows of Kilimanjaro.",
    includes: ["Return road transport from Nairobi", "Full board lodge or camp", "Afternoon and morning game drives"] },
  { title: "Great Migration Journey", days: "4 days, 3 nights", img: PHOTOS.river, pps: 780, single: 150,
    text: "Follow the herds in season, usually July to October. River crossings are wild and never guaranteed.",
    includes: ["Return road transport from Nairobi", "Full board tented camp", "Full-day game drive to the Mara River"] },
];
