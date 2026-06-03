# Administracion y configuracion de Odoo

Continuacion del ejercicio de instalacion. Se asume que el contenedor de Odoo ya esta corriendo en `http://localhost:8069`.

## 1. Configuracion de la empresa

1. Iniciar sesion como **admin**.
2. Menu **Ajustes** -> **Usuarios y Empresas** -> **Empresas**.
3. Editar la empresa "My Company" con datos reales:
   - Nombre: "Cafeteria Aroma SL"
   - NIF: B12345678
   - Direccion: Calle Falsa 123, 28080 Madrid
   - Moneda: EUR
4. Subir un logotipo.

## 2. Activar el modo desarrollador

`Ajustes` -> `Activate the developer mode` (al final de la pagina). Permite ver IDs internos y editar vistas.

## 3. Creacion de usuarios y roles

1. **Ajustes** -> **Usuarios y Empresas** -> **Usuarios** -> **Nuevo**.
2. Crear tres usuarios de ejemplo con distintos perfiles:

| Usuario | Email | Rol principal |
|---|---|---|
| ana@aroma.local | Ana Martin | Ventas (Administrador) |
| luis@aroma.local | Luis Perez | Inventario (Usuario) |
| sara@aroma.local | Sara Lopez | Contabilidad (Solo lectura) |

3. Marcar los **grupos de seguridad** correspondientes en cada usuario.

## 4. Configuracion de impuestos

1. **Contabilidad** -> **Configuracion** -> **Impuestos**.
2. Verificar que el IVA 21 % esta activo.
3. Crear un IVA reducido del 10 % si no existe.

## 5. Lista de productos inicial

1. **Inventario** -> **Productos** -> **Productos** -> **Nuevo**.
2. Anadir tres productos:

| Producto | Tipo | Precio venta | Impuesto |
|---|---|---|---|
| Espresso | Servicio | 1,50 EUR | IVA 10 % |
| Capuccino | Servicio | 2,20 EUR | IVA 10 % |
| Croissant | Almacenable | 1,80 EUR | IVA 10 % |

## 6. Copia de seguridad

Para copia de la base de datos via interfaz:

1. Cerrar sesion.
2. Visitar `http://localhost:8069/web/database/manager`.
3. Master Password = `admin`. Pulsar **Backup**.
4. Guardar el archivo `.zip` resultante en una carpeta segura.

Para copia via comando (recomendado en produccion):

```powershell
docker exec odoo-db pg_dump -U odoo demo > backup-demo.sql
```

## 7. Verificacion del ejercicio

Cuando se ha completado correctamente:

- La empresa muestra los datos reales en facturas y presupuestos.
- Los tres usuarios pueden iniciar sesion y ven solo lo que les corresponde.
- Existen al menos tres productos creados con precio y IVA.
- Se ha generado y descargado al menos una copia de seguridad.
