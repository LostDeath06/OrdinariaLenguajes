# Validar los XML contra el esquema

## Forma de asociacion utilizada

Cada XML referencia el esquema mediante:

```xml
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
xsi:noNamespaceSchemaLocation="productos.xsd"
```

Esta es la forma estandar cuando el esquema no define `targetNamespace`.

## Opciones de validacion

### 1. Validador online del W3C
1. Abrir https://www.w3.org/2001/03/webdata/xsv
2. Subir `productos.xsd` y luego el XML.

### 2. Con xmllint (incluido en libxml2)

```powershell
xmllint --noout --schema productos.xsd productos_validos.xml
xmllint --noout --schema productos.xsd productos_invalidos.xml
```

El primero debe imprimir `productos_validos.xml validates`.
El segundo mostrara los tres errores marcados en los comentarios del archivo.

### 3. En VS Code

Con la extension **XML (Red Hat)**, basta con que la pestaña XML este enfocada: los errores aparecen subrayados en rojo en cuanto se guarda.

## Errores esperados en `productos_invalidos.xml`

1. Falta el elemento `<stock>` obligatorio en el primer producto.
2. Falta el atributo `codigo` y el precio es negativo en el segundo.
3. El stock del tercero no es un entero no negativo.
