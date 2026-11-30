export const AGENTS = [
  { id: "naruto", name: "Naruto", anime: "NARUTO", role: "Duelista", ability: "Kage Bunshin", detail: "Avanço veloz e clones que confundem a equipe rival.", mark: "螺", color: 0xf08a43, kind: "dash" },
  { id: "gojo", name: "Gojo Satoru", anime: "JUJUTSU KAISEN", role: "Controlador", ability: "Vazio Ilimitado", detail: "Uma zona de energia desacelera inimigos próximos.", mark: "無", color: 0x80c9cb, kind: "slow" },
  { id: "mikasa", name: "Mikasa", anime: "ATTACK ON TITAN", role: "Duelista", ability: "Equipamento 3D", detail: "Um impulso aéreo reposiciona você em um instante.", mark: "進", color: 0xb35c49, kind: "dash" },
  { id: "tanjiro", name: "Tanjiro", anime: "DEMON SLAYER", role: "Sentinela", ability: "Respiração da Água", detail: "Recupera parte da vida e lança um corte de água.", mark: "水", color: 0x54aaa9, kind: "heal" },
  { id: "zenitsu", name: "Zenitsu", anime: "DEMON SLAYER", role: "Duelista", ability: "Trovão e Relâmpago", detail: "Uma investida elétrica danifica rivais no caminho.", mark: "雷", color: 0xe4bd53, kind: "slash" },
  { id: "kakashi", name: "Kakashi", anime: "NARUTO", role: "Iniciador", ability: "Chidori", detail: "Uma investida perfurante atinge o alvo à frente.", mark: "雷", color: 0x8a95a3, kind: "slash" },
  { id: "itachi", name: "Itachi", anime: "NARUTO", role: "Controlador", ability: "Tsukuyomi", detail: "Um pulso de genjutsu paralisa inimigos próximos.", mark: "月", color: 0xa74b46, kind: "slow" },
  { id: "luffy", name: "Luffy", anime: "ONE PIECE", role: "Duelista", ability: "Gomu Gomu no Pistol", detail: "Um soco de longo alcance atinge o primeiro rival.", mark: "麦", color: 0xe04e45, kind: "beam" },
  { id: "ichigo", name: "Ichigo", anime: "BLEACH", role: "Duelista", ability: "Getsuga Tenshō", detail: "Uma lâmina de energia atravessa a linha de tiro.", mark: "月", color: 0xe8d5a4, kind: "beam" },
  { id: "levi", name: "Levi Ackerman", anime: "ATTACK ON TITAN", role: "Duelista", ability: "Corte Giratório", detail: "Gira em alta velocidade, ferindo inimigos ao redor.", mark: "兵", color: 0x798b76, kind: "spin" },
  { id: "sasuke", name: "Sasuke Uchiha", anime: "NARUTO", role: "Duelista", ability: "Chidori Nagashi", detail: "Uma descarga elétrica atinge rivais na linha de frente.", mark: "写", color: 0x6e84a6, kind: "slash" },
  { id: "nezuko", name: "Nezuko", anime: "DEMON SLAYER", role: "Sentinela", ability: "Explosão de Sangue", detail: "Recupera aliados próximos e espalha uma onda ardente.", mark: "禰", color: 0xc66c89, kind: "heal" },
  { id: "rengoku", name: "Rengoku", anime: "DEMON SLAYER", role: "Iniciador", ability: "Nona Forma: Rengoku", detail: "Um corte de fogo avança pela linha de mira.", mark: "炎", color: 0xe58b38, kind: "beam" },
  { id: "zoro", name: "Roronoa Zoro", anime: "ONE PIECE", role: "Duelista", ability: "Oni Giri", detail: "Um avanço de três lâminas atinge o alvo mais próximo.", mark: "刀", color: 0x66a37e, kind: "slash" },
  { id: "goku", name: "Goku", anime: "DRAGON BALL", role: "Duelista", ability: "Kamehameha", detail: "Uma rajada de energia alcança oponentes distantes.", mark: "亀", color: 0x548cdd, kind: "beam" }
];

/** Resistência, mobilidade e utilidade (0–100) por tipo de habilidade. */
export const KIND_STATS = {
  dash: [72, 96, 62], slow: [76, 62, 94], heal: [88, 68, 90], slash: [84, 88, 70], beam: [68, 72, 89], spin: [86, 82, 68]
};

/** Duração base de recarga (s) por tipo de habilidade. */
export const KIND_COOLDOWN = { dash: 15, slow: 18, heal: 15, slash: 15, beam: 15, spin: 15 };
