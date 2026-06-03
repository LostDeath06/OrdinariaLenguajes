# Esquema XSD: catalogo de productos

Este XSD define la estructura de un catalogo de productos de una tienda y demuestra como construir descripciones reutilizables:

- `tipoCategoria` -> tipo simple con enumeracion (informatica, oficina, hogar).
- `tipoPrecio` -> tipo simple basado en `xs:decimal` con dos decimales y minimo 0.
- `tipoProducto` -> tipo complejo con secuencia obligatoria y atributos `codigo` y `alta`.
- `catalogo` -> elemento raiz con uno o mas productos y atributo `tienda`.

## Caracteristicas demostradas

1. Definicion de **tipos simples** con `restriction`.
2. Definicion de **tipos complejos** reutilizables con `complexType name="..."`.
3. **Atributos** con `use="required"`.
4. Limites numericos (`maxInclusive`, `minInclusive`, `fractionDigits`).
5. **Cardinalidades** con `minOccurs` y `maxOccurs`.

El esquema sirve de base para los ejercicios siguientes de asociacion y validacion.
