/**
 * Lógica de conversión de unidades, sin dependencias de React,
 * para que pueda probarse de forma aislada.
 */

export type IdCategoria = "longitud" | "peso" | "temperatura" | "volumen";

export interface Unidad {
  id: string;
  nombre: string;
  simbolo: string;
}

interface UnidadLineal extends Unidad {
  /** Cuántas unidades base equivale 1 de esta unidad. */
  factor: number;
}

interface UnidadTemperatura extends Unidad {
  aKelvin: (valor: number) => number;
  desdeKelvin: (valor: number) => number;
}

export interface Categoria {
  id: IdCategoria;
  nombre: string;
  unidades: Unidad[];
}

const LONGITUD: UnidadLineal[] = [
  { id: "mm", nombre: "Milímetro", simbolo: "mm", factor: 0.001 },
  { id: "cm", nombre: "Centímetro", simbolo: "cm", factor: 0.01 },
  { id: "m", nombre: "Metro", simbolo: "m", factor: 1 },
  { id: "km", nombre: "Kilómetro", simbolo: "km", factor: 1000 },
  { id: "in", nombre: "Pulgada", simbolo: "in", factor: 0.0254 },
  { id: "ft", nombre: "Pie", simbolo: "ft", factor: 0.3048 },
  { id: "yd", nombre: "Yarda", simbolo: "yd", factor: 0.9144 },
  { id: "mi", nombre: "Milla", simbolo: "mi", factor: 1609.344 },
];

const PESO: UnidadLineal[] = [
  { id: "mg", nombre: "Miligramo", simbolo: "mg", factor: 0.000001 },
  { id: "g", nombre: "Gramo", simbolo: "g", factor: 0.001 },
  { id: "kg", nombre: "Kilogramo", simbolo: "kg", factor: 1 },
  { id: "t", nombre: "Tonelada", simbolo: "t", factor: 1000 },
  { id: "oz", nombre: "Onza", simbolo: "oz", factor: 0.028349523125 },
  { id: "lb", nombre: "Libra", simbolo: "lb", factor: 0.45359237 },
];

const VOLUMEN: UnidadLineal[] = [
  { id: "ml", nombre: "Mililitro", simbolo: "ml", factor: 0.001 },
  { id: "l", nombre: "Litro", simbolo: "l", factor: 1 },
  { id: "m3", nombre: "Metro cúbico", simbolo: "m³", factor: 1000 },
  { id: "gal", nombre: "Galón (EE. UU.)", simbolo: "gal", factor: 3.785411784 },
  { id: "floz", nombre: "Onza líquida (EE. UU.)", simbolo: "fl oz", factor: 0.0295735295625 },
];

const TEMPERATURA: UnidadTemperatura[] = [
  {
    id: "c",
    nombre: "Grado Celsius",
    simbolo: "°C",
    aKelvin: (v) => v + 273.15,
    desdeKelvin: (k) => k - 273.15,
  },
  {
    id: "f",
    nombre: "Grado Fahrenheit",
    simbolo: "°F",
    aKelvin: (v) => ((v - 32) * 5) / 9 + 273.15,
    desdeKelvin: (k) => ((k - 273.15) * 9) / 5 + 32,
  },
  {
    id: "k",
    nombre: "Kelvin",
    simbolo: "K",
    aKelvin: (v) => v,
    desdeKelvin: (k) => k,
  },
];

const LINEALES: Record<Exclude<IdCategoria, "temperatura">, UnidadLineal[]> = {
  longitud: LONGITUD,
  peso: PESO,
  volumen: VOLUMEN,
};

const soloDatos = ({ id, nombre, simbolo }: Unidad): Unidad => ({ id, nombre, simbolo });

export const CATEGORIAS: Categoria[] = [
  { id: "longitud", nombre: "Longitud", unidades: LONGITUD.map(soloDatos) },
  { id: "peso", nombre: "Peso", unidades: PESO.map(soloDatos) },
  { id: "temperatura", nombre: "Temperatura", unidades: TEMPERATURA.map(soloDatos) },
  { id: "volumen", nombre: "Volumen", unidades: VOLUMEN.map(soloDatos) },
];

function buscar<T extends Unidad>(lista: T[], id: string): T {
  const unidad = lista.find((u) => u.id === id);
  if (!unidad) {
    throw new Error(`Unidad desconocida: ${id}`);
  }
  return unidad;
}

/** Convierte `valor` de la unidad `desde` a la unidad `hasta` dentro de una categoría. */
export function convertir(
  categoria: IdCategoria,
  valor: number,
  desde: string,
  hasta: string,
): number {
  if (!Number.isFinite(valor)) {
    throw new Error("El valor debe ser un número finito");
  }

  if (categoria === "temperatura") {
    const origen = buscar(TEMPERATURA, desde);
    const destino = buscar(TEMPERATURA, hasta);
    const kelvin = origen.aKelvin(valor);
    if (kelvin < 0) {
      throw new Error("La temperatura no puede ser inferior al cero absoluto");
    }
    return destino.desdeKelvin(kelvin);
  }

  const lista = LINEALES[categoria];
  const origen = buscar(lista, desde);
  const destino = buscar(lista, hasta);
  return (valor * origen.factor) / destino.factor;
}

/** Formatea un resultado con un máximo de 6 decimales y formato español. */
export function formatear(valor: number): string {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 6 }).format(valor);
}

/**
 * Parses user input. If it contains a comma it is read as Spanish format:
 * dots are thousands separators and the comma is the decimal separator.
 */
export function parsearNumero(texto: string): number {
  const limpio = texto.trim();
  if (limpio === "") {
    return Number.NaN;
  }
  const normalizado = limpio.includes(",")
    ? limpio.replaceAll(".", "").replace(",", ".")
    : limpio;
  return Number(normalizado);
}
