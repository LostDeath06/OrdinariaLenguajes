# Como ver la transformacion

## Opcion 1: navegador (mas sencillo)

El XML ya incluye la directiva `<?xml-stylesheet type="text/xsl" href="peliculas.xsl"?>`.

> Importante: Chrome y Edge no aplican XSLT cuando se abre el XML por **doble clic** desde el disco por restricciones de seguridad (`file://`). Se debe servir por HTTP:

```powershell
# Desde esta carpeta, con Python instalado
python -m http.server 8000
# Despues abrir: http://localhost:8000/peliculas.xml
```

En **Firefox** suele funcionar tambien con doble clic directamente.

## Opcion 2: xsltproc (linea de comandos)

```powershell
xsltproc peliculas.xsl peliculas.xml > resultado.html
start resultado.html
```

## Lo que hace la transformacion

- Lista las peliculas en una tabla **ordenada por nota descendente** (`xsl:sort`).
- Calcula totales con `count()` y `sum()`.
- Filtra las peliculas con `nota >= 9` usando un predicado XPath.
- Formatea la media con `format-number(... , '0.00')`.

## Tecnologias

- **XSLT 1.0** para las plantillas de transformacion.
- **XPath 1.0** para localizar nodos (`peliculas/pelicula`, `@anyo`, `nota`).
- El resultado es **HTML5** que cualquier navegador puede mostrar.
