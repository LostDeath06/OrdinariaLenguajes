# Herramientas de creacion y validacion XML/XSD

Comparativa practica con un mismo caso de uso (agenda de contactos).

## 1. Oxygen XML Editor

- Editor profesional de pago.
- Detecta errores en tiempo real, autocompleta con el esquema y permite XSLT/XQuery.
- Util para esquemas grandes y proyectos complejos.

## 2. XMLSpy

- Alternativa profesional al anterior.
- Vista grafica del esquema, generacion de XSD desde XML de ejemplo.

## 3. xmllint (libxml2)

```powershell
xmllint --noout --schema contactos.xsd contactos.xml
```

- Gratuito y rapido.
- Ideal para integracion en scripts y pipelines de CI.

## 4. VS Code + extension XML (Red Hat)

- Gratuito, en el editor habitual.
- Subraya errores conforme se escribe.
- Suficiente para la mayoria de proyectos formativos.

## 5. Script propio en PowerShell (`validar.ps1`)

Este ejercicio incluye un script `validar.ps1` que usa las clases `System.Xml.Schema` de .NET para validar sin instalar nada extra. Ejecutar:

```powershell
.\validar.ps1
```

Salida esperada para este ejercicio: `OK: contactos.xml valida correctamente contra contactos.xsd`.

## Ficheros incluidos

- `contactos.xsd` -> esquema con email validado por expresion regular.
- `contactos.xml` -> instancia valida.
- `validar.ps1` -> script de validacion usando .NET.
