import type { Category, GiftFunding, GiftOption } from "@/data/wishlist";

export interface ChristmasGift {
  id: string;
  name: string;
  description: string;
  category: Category;
  priority?: number;
  hidden?: boolean;
  priceMin?: number;
  priceMax?: number;
  funding: GiftFunding;
  images: string[];
  options: GiftOption[];
}

export const christmasGifts: ChristmasGift[] = [
  {
    id: "tarjeta-grafica",
    hidden: true,
    name: "Tarjeta gráfica RX 9060 XT 16GB",
    description:
      "Upgrade para mi PC gamer. Cualquier modelo de RX 9060 XT con 16GB sirve (ojo: no la de 8GB).",
    category: "pc",
    priceMin: 600000,
    priceMax: 650000,
    funding: { kind: "abono", goal: 600000, contributed: 0 },
    images: ["/tarjeta-grafica.webp"],
    options: [
      {
        name: "Gigabyte Radeon RX 9060 XT Gaming 16G",
        label: "principal",
        referencePrice: 598500,
        store: "Nuevatec",
        url: "https://nuevatec.cl/gigabyte-radeon-rx-9060-xt-gaming-16g-gv-r9060xtgaming-16gd/",
      },
      {
        name: "PowerColor Reaper RX 9060 XT 16GB",
        label: "alternativa",
        referencePrice: 649000,
        store: "SoloTodo (compara tiendas)",
        url: "https://www.solotodo.cl/products/279589-powercolor-reaper-amd-radeon-rx-9060-xt-16gb-gddr6-rx9060xt-16g-a",
      },
    ],
  },
  {
    id: "drone",
    hidden: true,
    name: "Drone DJI Mini 3 Fly More Combo",
    description:
      "Versión Fly More Combo con control DJI RC (el que trae pantalla) y 3 baterías.",
    category: "hobby",
    priceMin: 690000,
    priceMax: 750000,
    funding: { kind: "abono", goal: 690000, contributed: 0 },
    images: ["/drone.webp"],
    options: [
      {
        name: "DJI Mini 3 Fly More Combo (DJI RC)",
        label: "principal",
        referencePrice: 689990,
        store: "Dronestore",
        url: "https://dronestore.cl/dji-mini-3/14-dji-mini-3-fly-more-combo-dji-rc-gl-6941565949912.html",
      },
      {
        name: "DJI Mini 3 Fly More Combo (DJI RC)",
        label: "alternativa",
        referencePrice: 747641,
        store: "Rincón Fotográfico",
        url: "https://rinconfotografico.cl/dji-mini-3-fly-more-combo-dji-rc-gl",
      },
    ],
  },
  {
    id: "audifonos",
    name: "Audífonos inalámbricos para PC",
    description: "Inalámbricos con receptor USB y micrófono para jugar con amigos.",
    category: "pc",
    priority: 3,
    priceMin: 155000,
    priceMax: 200000,
    funding: { kind: "regalo", reserved: false },
    images: ["/audifonos.webp"],
    options: [
      {
        name: "SteelSeries Arctis Nova 5 Wireless",
        label: "principal",
        referencePrice: 177990,
        store: "SoloTodo (compara tiendas)",
        url: "https://www.solotodo.cl/products/255339-steelseries-arctis-nova-5-wireless-black-61670",
      },
      {
        name: "Razer BlackShark V2 Pro (2023)",
        label: "alternativa",
        referencePrice: 164990,
        store: "Progaming",
        url: "https://progaming.cl/producto/perifericos/audifonos-perifericos/audifono-gamer-razer-blackshark-v2-pro-black-2023/",
      },
    ],
  },
  {
    id: "silla",
    name: "Silla ergonómica",
    description:
      "Puede ser cualquier modelo. Que tenga soporte lumbar regulable, respaldo de malla, que se recline y brazos regulables.",
    category: "setup",
    priority: 4,
    priceMin: 90000,
    priceMax: 130000,
    funding: { kind: "regalo", reserved: false },
    images: ["/silla.webp", "/silla2.webp"],
    options: [
      {
        name: "Silla Ergonómica Kannia",
        label: "principal",
        referencePrice: 148911,
        store: "Prido",
        url: "https://www.prido.cl/producto/silla-ergonomica-kannia/",
      },
      {
        name: "Silla Ejecutiva Ergonómica OC-6748",
        label: "alternativa",
        referencePrice: 110700,
        store: "Mobiliario Tech",
        url: "https://mobiliariostechchile.cl/silla-ejecutiva-ergonomica-oc-6748",
      },
    ],
  },
  {
    id: "mando",
    name: "Mando para PC estilo PlayStation",
    description: "Con los sticks a la misma altura, como el de PlayStation.",
    category: "pc",
    priority: 5,
    priceMin: 50000,
    priceMax: 85000,
    funding: { kind: "regalo", reserved: false },
    images: ["/mando.webp"],
    options: [
      {
        name: "DualSense (Sony)",
        label: "principal",
        referencePrice: 74990,
        store: "Paris",
        url: "https://www.paris.cl/control-inalambrico-dualsense-volcanic-red-594988999.html",
      },
      {
        name: "Redragon Darkflame G820",
        label: "alternativa",
        referencePrice: null,
        store: "Easy",
        url: "https://www.easy.cl/control-gamer-redragon-darkflame-g820-hall-effect-bluetooth-mkkrd2q8nm/p",
      },
    ],
  },
  {
    id: "juegos-steam",
    name: "Juegos de Steam",
    description:
      "Cualquiera de estos tres. Se pueden regalar directo desde Steam a mi cuenta. Suelen bajar a la mitad en las ofertas de Steam.",
    category: "juegos",
    priority: 10,
    priceMin: 35000,
    priceMax: 42000,
    funding: { kind: "regalo", reserved: false },
    images: ["/juegos-steam.webp", "/juegos-steam2.webp", "/juegos-steam3.webp"],
    options: [
      {
        name: "Marvel's Spider-Man 2",
        label: "opcion",
        referencePrice: 42000,
        store: "Steam",
        url: "https://store.steampowered.com/app/2651280",
      },
      {
        name: "Marvel's Spider-Man: Miles Morales",
        label: "opcion",
        referencePrice: 35000,
        store: "Steam",
        url: "https://store.steampowered.com/app/1817190",
      },
      {
        name: "The Last of Us Part I",
        label: "opcion",
        referencePrice: 42000,
        store: "Steam",
        url: "https://store.steampowered.com/app/1888930",
      },
    ],
  },
  {
    id: "soporte-audifonos",
    name: "Soporte para audífonos",
    description: "Soporte de escritorio para colgar los audífonos.",
    category: "setup",
    priority: 11,
    priceMin: 13000,
    priceMax: 32000,
    funding: { kind: "regalo", reserved: false },
    images: ["/soporte-audifonos.webp"],
    options: [
      {
        name: "IKEA LÅNESPELARE (madera)",
        label: "principal",
        referencePrice: 12990,
        store: "IKEA",
        url: "https://www.ikea.com/cl/es/p/lanespelare-soporte-audifonos-chapa-fresno-80571524",
      },
      {
        name: "Trust GXT 265 Cintar RGB + hub USB",
        label: "alternativa",
        referencePrice: 31491,
        store: "Paris",
        url: "https://www.paris.cl/soporte-stand-gamer-rgb-para-audifonos-trust-gxt-265-hub-MKG0P01JFO.html",
      },
    ],
  },
  {
    id: "lampara-monitor",
    name: "Lámpara de monitor (light bar)",
    description:
      "Barra de luz que va colgada sobre el monitor. La Xiaomi es suficiente; la BenQ es la premium.",
    category: "setup",
    priority: 12,
    funding: { kind: "regalo", reserved: false },
    images: ["/lampara-monitor.webp"],
    options: [
      {
        name: "Xiaomi Mi Computer Monitor Light Bar",
        label: "principal",
        referencePrice: null,
        store: "Xiaomi Chile",
        url: "https://www.mi.com/cl/product/mi-computer-monitor-light-bar/",
      },
      {
        name: "BenQ ScreenBar",
        label: "alternativa",
        referencePrice: 180990,
        store: "Líder",
        url: "https://www.lider.cl/ip/accesorios-computacion/luz-de-monitor-benq-screenbar-led-con-atenuacion-automatica-usb-500-lx/00084004603633",
      },
    ],
  },
  {
    id: "mini-pc",
    name: "Mini PC para servidor Linux",
    description:
      "Para dejar un servidor siempre prendido. Sirve un mini PC Intel N100 nuevo o un Lenovo ThinkCentre Tiny / Dell OptiPlex Micro usado, con i5 de 6ta gen o superior y ojalá 16GB de RAM.",
    category: "pc",
    priority: 13,
    funding: { kind: "regalo", reserved: false },
    images: ["/mini-pc.webp", "/mini-pc2.webp"],
    options: [
      {
        name: "Lenovo ThinkCentre M900 Tiny reacondicionado (i5-6500T, 16GB, 480GB SSD)",
        label: "referencia",
        referencePrice: null,
        store: "Ripley",
        url: "https://simple.ripley.cl/pc-lenovo-thinkcentre-m900-tiny-core-i5-6ta-gen-16gb-ram-480gb-ssd-reacondicionado-mpm10003100033",
      },
    ],
  },
  {
    id: "ups",
    name: "UPS para el PC",
    description:
      "De unos 1000VA / 600W, de 220V con enchufes chilenos (no los de 110V). Ideal si es de onda senoidal pura.",
    category: "pc",
    priority: 14,
    funding: { kind: "regalo", reserved: false },
    images: ["/ups.webp", "/ups2.webp"],
    options: [],
  },
  {
    id: "pantuflas",
    name: "Pantuflas divertidas",
    description:
      "De peluche y con forma de personaje, como Mimikyu, Gengar, Snorlax o Chimuelo.",
    category: "ropa",
    priority: 15,
    funding: { kind: "regalo", reserved: false },
    images: ["/pantuflas.webp", "/pantuflas2.webp", "/pantuflas3.webp", "/pantuflas4.webp"],
    options: [],
  },
];
