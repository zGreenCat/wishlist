import type { Category, GiftFunding, GiftOption } from "@/data/wishlist";

export interface ChristmasGift {
  id: string;
  name: string;
  description: string;
  category: Category;
  priority?: number;
  hidden?: boolean;
  priceMin: number;
  priceMax: number;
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
];
