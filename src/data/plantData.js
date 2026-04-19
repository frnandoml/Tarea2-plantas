const plantList = [
  {
    id: "monstera",
    name: "Monstera deliciosa",
    scientificName: "Monstera deliciosa",
    family: "Araceae",
    genus: "Monstera",
    origin: "Selvas tropicales de México y América Central",
    type: "Trepadora perenne",
    soil: "Sustrato suelto y bien drenado, rico en materia orgánica.",
    light: "Luz brillante indirecta.",
    intensity: "Media - Alta",
    water: "1-2 veces por semana. Deja secar los primeros 2-3 cm del sustrato.",
    location: "Apta para interiores y exteriores en climas cálidos y sin heladas.",
    tips: [
      "Limpia las hojas para mantenerlas sanas y brillantes.",
      "Usa un tutor si quieres que trepe y crezca más grande.",
      "Fertiliza cada 4-6 semanas en primavera y verano."
    ],
    keywords: ["monstera", "costilla de adán", "split leaf"]
  },
  {
    id: "pothos",
    name: "Epipremnum aureum",
    scientificName: "Epipremnum aureum",
    family: "Araceae",
    genus: "Epipremnum",
    origin: "Islas Salomón",
    type: "Planta colgante",
    soil: "Mezcla ligera y bien drenada con perlita.",
    light: "Luz indirecta media a brillante.",
    intensity: "Media",
    water: "Riega cada 7-10 días, permitiendo que la capa superior del sustrato se seque.",
    location: "Ideal para interiores con sombra parcial.",
    tips: [
      "Evita el sol directo fuerte para no quemar sus hojas.",
      "Recorta los tallos si crece demasiado largo.",
      "Regálala cuando veas raíces asomando por las macetas."
    ],
    keywords: ["pothos", "potus", "potho", "scindapsus"]
  },
  {
    id: "ficus",
    name: "Ficus lyrata",
    scientificName: "Ficus lyrata",
    family: "Moraceae",
    genus: "Ficus",
    origin: "África Occidental",
    type: "Árbol de interior",
    soil: "Sustrato nutritivo con buen drenaje y algo de materia orgánica.",
    light: "Luz brillante indirecta.",
    intensity: "Alta",
    water: "Riego moderado con ligera espera entre ciclos.",
    location: "Perfecto para interiores iluminados y cálidos.",
    tips: [
      "Limpia sus hojas grandes frecuentemente para evitar polvo.",
      "Gira la planta para que crezca pareja.",
      "Mantén la humedad sin encharcar el sustrato."
    ],
    keywords: ["ficus", "lira", "fiddle leaf", "fig"]
  },
  {
    id: "calathea",
    name: "Calathea orbifolia",
    scientificName: "Calathea orbifolia",
    family: "Marantaceae",
    genus: "Calathea",
    origin: "Bosques tropicales de Sudamérica",
    type: "Planta de follaje",
    soil: "Sustrato húmedo, ligero y rico en materia orgánica.",
    light: "Luz indirecta suave.",
    intensity: "Media",
    water: "Mantén el sustrato siempre ligeramente húmedo.",
    location: "Excelente para interiores con humedad ambiente alta.",
    tips: [
      "Evita corrientes frías y sol directo.",
      "Rocía sus hojas si el aire es seco.",
      "Cambia el agua de riego si es muy calcárea."
    ],
    keywords: ["calathea", "prayer plant", "orbifolia", "marantaceae"]
  },
  {
    id: "suculent",
    name: "Echeveria elegans",
    scientificName: "Echeveria elegans",
    family: "Crassulaceae",
    genus: "Echeveria",
    origin: "México",
    type: "Planta suculenta",
    soil: "Mezcla para cactus con buen drenaje.",
    light: "Mucho sol brillante o luz indirecta muy intensa.",
    intensity: "Alta",
    water: "Riega cada 10-14 días y deja secar el sustrato casi por completo.",
    location: "Ideal en interiores soleados o terrazas protegidas.",
    tips: [
      "Evita el exceso de riego para prevenir pudrición.",
      "Agrega grava decorativa para mejorar drenaje.",
      "Gira la maceta para que la planta quede uniforme."
    ],
    keywords: ["suculenta", "echeveria", "rosa de piedra", "cactus"]
  }
];

const defaultPlant = plantList[0];

function identifyPlantByFilename(filename) {
  const normalized = filename.toLowerCase();
  const match = plantList.find((plant) =>
    plant.keywords.some((keyword) => normalized.includes(keyword))
  );
  if (match) {
    return {
      item: match,
      method: "basado en el nombre del archivo"
    };
  }

  const randomIndex = Math.floor(Math.random() * plantList.length);
  return {
    item: plantList[randomIndex],
    method: "selección aleatoria de planta predefinida"
  };
}

window.plantList = plantList;
window.defaultPlant = defaultPlant;
window.identifyPlantByFilename = identifyPlantByFilename;
