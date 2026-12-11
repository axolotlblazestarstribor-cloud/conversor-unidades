"use client";

import { useState } from "react";
import {
  CATEGORIAS,
  convertir,
  formatear,
  type IdCategoria,
} from "@/lib/conversiones";
import styles from "./Conversor.module.css";

export default function Conversor() {
  const [categoriaId, setCategoriaId] = useState<IdCategoria>("longitud");
  const categoria = CATEGORIAS.find((c) => c.id === categoriaId)!;

  const [desde, setDesde] = useState(categoria.unidades[0].id);
  const [hasta, setHasta] = useState(categoria.unidades[1].id);
  const [entrada, setEntrada] = useState("1");

  function cambiarCategoria(id: IdCategoria) {
    const nueva = CATEGORIAS.find((c) => c.id === id)!;
    setCategoriaId(id);
    setDesde(nueva.unidades[0].id);
    setHasta(nueva.unidades[1].id);
  }

  function intercambiar() {
    setDesde(hasta);
    setHasta(desde);
  }

  let resultado = "";
  let error = "";
  const texto = entrada.trim().replace(",", ".");
  if (texto !== "") {
    const valor = Number(texto);
    if (Number.isNaN(valor)) {
      error = "Introduce un número válido";
    } else {
      try {
        resultado = formatear(convertir(categoriaId, valor, desde, hasta));
      } catch (e) {
        error = e instanceof Error ? e.message : "Error en la conversión";
      }
    }
  }

  const simboloDestino = categoria.unidades.find((u) => u.id === hasta)?.simbolo;

  return (
    <section className={styles.tarjeta} aria-label="Conversor">
      <div className={styles.pestanas} role="tablist" aria-label="Categoría">
        {CATEGORIAS.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === categoriaId}
            className={c.id === categoriaId ? styles.activa : undefined}
            onClick={() => cambiarCategoria(c.id)}
          >
            {c.nombre}
          </button>
        ))}
      </div>

      <label className={styles.campo}>
        <span>Valor</span>
        <input
          inputMode="decimal"
          value={entrada}
          onChange={(e) => setEntrada(e.target.value)}
          aria-invalid={error !== ""}
        />
      </label>

      <div className={styles.unidades}>
        <label className={styles.campo}>
          <span>De</span>
          <select value={desde} onChange={(e) => setDesde(e.target.value)}>
            {categoria.unidades.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre} ({u.simbolo})
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className={styles.intercambiar}
          onClick={intercambiar}
          aria-label="Intercambiar unidades"
          title="Intercambiar unidades"
        >
          ⇄
        </button>

        <label className={styles.campo}>
          <span>A</span>
          <select value={hasta} onChange={(e) => setHasta(e.target.value)}>
            {categoria.unidades.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre} ({u.simbolo})
              </option>
            ))}
          </select>
        </label>
      </div>

      <output className={styles.resultado} aria-live="polite" data-testid="resultado">
        {error ? (
          <span className={styles.error}>{error}</span>
        ) : resultado ? (
          <>
            {resultado} <small>{simboloDestino}</small>
          </>
        ) : (
          <span className={styles.vacio}>—</span>
        )}
      </output>
    </section>
  );
}
