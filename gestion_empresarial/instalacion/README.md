# Instalacion de Odoo Community con Docker

Guia practica para tener un Odoo en local en menos de 5 minutos.

## Requisitos previos

- **Docker Desktop** instalado en Windows 10/11 con WSL2.
- 4 GB de RAM libres como minimo.
- Puerto **8069** libre en la maquina.

## Pasos

### 1. Estructura del proyecto

```
instalacion/
  docker-compose.yml
  addons/        <- aqui se montaran modulos extra
```

Crear la carpeta de addons:

```powershell
New-Item -ItemType Directory -Force addons
```

### 2. Levantar los contenedores

Desde esta carpeta:

```powershell
docker compose up -d
```

Salida esperada: dos contenedores en marcha (`odoo-db` y `odoo-app`).

### 3. Comprobar que esta corriendo

```powershell
docker compose ps
```

Ambos servicios deben aparecer como `running`.

### 4. Acceder a Odoo

Abrir el navegador en:

```
http://localhost:8069
```

En el primer arranque pedira crear la base de datos:

| Campo | Valor sugerido |
|---|---|
| Master Password | admin |
| Database Name | demo |
| Email | admin@demo.local |
| Password | admin |
| Phone number | (vacio) |
| Country | Spain |
| Demo data | marcado |

Pulsar **Create database**. Tras un par de minutos, se accede al panel principal.

## Parada y reinicio

```powershell
docker compose stop      # para sin borrar datos
docker compose start     # vuelve a arrancar
docker compose down      # para y elimina contenedores (los volumenes persisten)
docker compose down -v   # ATENCION: borra tambien los datos
```

## Verificacion

- Acceder a `http://localhost:8069/web/database/manager` y ver la base `demo` creada.
- Iniciar sesion con `admin` / `admin` (la contrasena elegida en el paso 4).
- Pulsar el menu de **Apps** y ver el catalogo de modulos disponibles.

Con esto el ERP esta listo para los ejercicios de administracion, configuracion e integracion de modulos.
