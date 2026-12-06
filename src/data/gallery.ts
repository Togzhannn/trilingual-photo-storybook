import { tr, type Localized } from "./i18n";
export type GalleryCategory = "painting" | "photography";
export type GalleryItem = {
  src: string;
  category: GalleryCategory;
  alt: Localized;
  caption: Localized;
};
export const gallery: GalleryItem[] = [
  {
    src: "/images/gallery/park-bridge-dusk.webp",
    category: "photography",
    alt: tr(
      "A walkway with black railings and lamp posts in a park at dusk",
      "Кешке жақын саябақтағы қара қоршауы мен шамдары бар жаяу жол",
      "Дорожка с чёрными перилами и фонарями в парке на закате",
    ),
    caption: tr("Park at dusk", "Кешкі саябақ", "Парк на закате"),
  },
  {
    src: "/images/gallery/almaty-tv-tower.webp",
    category: "photography",
    alt: tr(
      "A TV tower rising between tall pine trees",
      "Биік қарағайлар арасынан көрінетін теледидар мұнарасы",
      "Телебашня между высокими соснами",
    ),
    caption: tr("Looking up", "Жоғары қарап", "Взгляд вверх"),
  },
  {
    src: "/images/gallery/ferris-wheel-night.webp",
    category: "photography",
    alt: tr(
      "A lit Ferris wheel against the night sky",
      "Түнгі аспан аясындағы жарықтандырылған шолу дөңгелегі",
      "Освещённое колесо обозрения на фоне ночного неба",
    ),
    caption: tr("Night lights", "Түнгі шамдар", "Ночные огни"),
  },
  {
    src: "/images/gallery/mountain-road.webp",
    category: "photography",
    alt: tr(
      "A road leading toward green mountains under a blue sky",
      "Көк аспан астындағы жасыл таулар жаққа баратын жол",
      "Дорога к зелёным горам под синим небом",
    ),
    caption: tr("On the road", "Жолда", "В пути"),
  },
  {
    src: "/images/gallery/paint-by-numbers.webp",
    category: "painting",
    alt: tr(
      "A paint-by-numbers canvas with blossoms, paint pots and a brush",
      "Гүлдері бар, сандар бойынша боялатын кенеп, бояу ыдыстары мен қылқалам",
      "Холст-раскраска по номерам с цветами, баночки с краской и кисть",
    ),
    caption: tr(
      "Paint by numbers, work in progress",
      "Сандар бойынша сурет, жұмыс жалғасуда",
      "Картина по номерам, в процессе",
    ),
  },
];
