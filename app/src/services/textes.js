// "8213...4471" : début et fin d'un long nombre
export const abreger = (texte) =>
  texte.length <= 11 ? texte : `${texte.slice(0, 4)}...${texte.slice(-4)}`;

// "1 inscrit", "2 inscrits". En français, 0 s'écrit au singulier.
export const compter = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
