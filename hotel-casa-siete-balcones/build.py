#!/usr/bin/env python3
"""Ensambla index.html a partir de las secciones.

Uso:
    python3 build.py

Toma plantilla/base.html, inserta en orden el contenido de cada carpeta
de secciones/ (orden alfabético: 01-navbar, 02-hero, ...) donde está el
marcador <!-- SECCIONES -->, y escribe index.html.
"""
import sys
from pathlib import Path

RAIZ = Path(__file__).parent
MARCADOR = "<!-- SECCIONES -->"


def main():
    plantilla = (RAIZ / "plantilla" / "base.html").read_text(encoding="utf-8")
    if MARCADOR not in plantilla:
        sys.exit(f"No se encontró el marcador {MARCADOR} en plantilla/base.html")

    piezas = []
    for carpeta in sorted((RAIZ / "secciones").iterdir()):
        if not carpeta.is_dir():
            continue
        archivos = sorted(carpeta.glob("*.html"))
        if not archivos:
            sys.exit(f"La carpeta {carpeta.name} no tiene ningún .html")
        for archivo in archivos:
            nombre = carpeta.name.split("-", 1)[-1].upper().replace("-", " ")
            piezas.append(f"  <!-- ============ {nombre} ============ -->")
            piezas.append(archivo.read_text(encoding="utf-8").rstrip())
            piezas.append("")
        print(f"  + {carpeta.name}")

    salida = plantilla.replace(MARCADOR, "\n".join(piezas).strip())
    (RAIZ / "index.html").write_text(salida, encoding="utf-8")
    print(f"index.html generado ({len(salida):,} bytes)")


if __name__ == "__main__":
    main()
