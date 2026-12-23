export const WHATSAPP = "254740023593"; // replace with the business number, digits only
const commons = (f, w = 1800) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
const page = (f) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replaceAll(" ", "_"))}`;
const photo = (file, by) => ({ src: commons(file), page: page(file), by });

export const PHOTOS = {
  lions: photo("Lions Family Portrait Masai Mara.jpg", "Benh Lieu Song, CC BY-SA 3.0"),
  kili: photo("Kilimanjaro from Amboseli.jpg", "Sergey Pesterev, CC BY-SA 4.0"),
  elephants: photo("Elephants at Amboseli national park against Mount Kilimanjaro.jpg", "Amoghavarsha JS, see file page"),
  river: photo("Masai Mara National Reserve 20 - Mara river crossing.jpg", "see file page, CC BY-SA 4.0"),
};

export const WILD = [
  { img: PHOTOS.lions, name: "Meet the pride", place: "Maasai Mara" },
  { img: PHOTOS.river, name: "Stand by the river", place: "Mara River crossing" },
  { img: PHOTOS.elephants, name: "Walk with giants", place: "Amboseli" },
  { img: PHOTOS.kili, name: "Wake to the mountain", place: "Kilimanjaro from Amboseli" },
];

export const PACKAGES = [
  { title: "Maasai Mara safari", days: "3 days", img: PHOTOS.lions, text: "Game drives in big cat country." },
  { title: "Amboseli escape", days: "2 days", img: PHOTOS.elephants, text: "Elephant herds beneath Kilimanjaro." },
  { title: "Migration journey", days: "4 days", img: PHOTOS.river, text: "Seasonal, usually July to October." },
];
