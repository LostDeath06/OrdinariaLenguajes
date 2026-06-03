# Comparativa DTD vs XML Schema (XSD)

Este ejercicio describe el mismo documento (`biblioteca` con `libro+`) en dos tecnologias distintas para que se vean sus diferencias.

| Caracteristica | DTD | XSD |
|---|---|---|
| Sintaxis | Propia, no XML | Es XML |
| Tipos de datos | Solo CDATA y PCDATA | xs:string, xs:integer, xs:date, xs:gYear, etc. |
| Espacios de nombres | No los soporta bien | Soporte completo |
| Reutilizacion | Entidades parametricas | Tipos complejos y simpleType |
| Estado | Tecnologia clasica | Recomendacion W3C, estandar actual |

## Ficheros del ejercicio

- `biblioteca.dtd` -> mismo modelo en DTD.
- `biblioteca.xsd` -> mismo modelo en XSD con tipos de datos reales.

Los dos esquemas describen una biblioteca formada por uno o mas libros, cada uno con titulo, uno o mas autores, anyo de publicacion y un genero opcional.
