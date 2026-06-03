# Integracion de modulos - Cafeteria Fidelidad

Modulo Odoo 17 propio que integra **Contactos** + **Ventas** + un modelo nuevo `cafeteria.fidelidad` para gestionar tarjetas de fidelidad de los clientes.

## Estructura

```
addons/
  cafeteria_fidelidad/
    __init__.py
    __manifest__.py
    models/
      __init__.py
      fidelidad.py        <- modelo nuevo
      res_partner.py      <- extension de Contactos
    security/
      ir.model.access.csv <- permisos
    views/
      fidelidad_views.xml <- tree, form, menu, secuencia
      partner_views.xml   <- pestana nueva en ficha de cliente
```

## Que demuestra

1. **Modelo nuevo** (`cafeteria.fidelidad`) con relacion many2one a `res.partner`.
2. **Herencia de modelo** (`res.partner`) anadiendo campos one2many y computed.
3. **Herencia de vista** insertando una pestana nueva en la ficha de contacto via `xpath`.
4. **Permisos por grupos** (`base.group_user` y `base.group_system`) en CSV.
5. **Secuencia automatica** para el codigo de tarjeta (`FID-00001`, `FID-00002`...).
6. **Menu y accion** propios para listar y editar tarjetas.

## Como instalarlo en el Odoo del ejercicio anterior

1. Copiar la carpeta `addons/cafeteria_fidelidad` dentro de la carpeta `addons` que monta `docker-compose.yml` del ejercicio de instalacion:

   ```powershell
   Copy-Item -Recurse addons\cafeteria_fidelidad ..\instalacion\addons\
   ```

2. Reiniciar Odoo para que detecte el nuevo addon:

   ```powershell
   docker compose -f ..\instalacion\docker-compose.yml restart odoo
   ```

3. En la interfaz de Odoo: **Apps** -> **Actualizar lista de aplicaciones** (necesita modo desarrollador) -> buscar **Cafeteria Fidelidad** -> **Instalar**.

4. Aparecera un menu superior **Fidelidad**. Crear una tarjeta y asignarle un cliente. Probar a anadir puntos y comprobar que el nivel pasa automaticamente de Bronce a Plata a partir de 100 y a Oro a partir de 500.

5. Abrir la ficha de ese cliente en **Contactos** y verificar que la pestana **Fidelidad** muestra las tarjetas y el total de puntos.

## Verificacion

- El menu **Fidelidad** existe.
- Una nueva tarjeta recibe codigo automatico tipo `FID-00001`.
- En `Contactos`, la ficha del cliente muestra una pestana **Fidelidad** con los puntos totales.
- Un usuario interno puede crear/editar pero no borrar tarjetas; un administrador del sistema si puede borrar.
