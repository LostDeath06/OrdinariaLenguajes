# Despliegue en GitHub Pages

Guia paso a paso para publicar esta carpeta como sitio estatico.

## 1. Repositorio en GitHub

1. Iniciar sesion en https://github.com
2. Pulsar **New repository**
3. Nombre del repo: `publicacion-github` (o cualquier otro)
4. Visibilidad: **Public**
5. **No** marcar "Add a README" (ya tenemos uno)

## 2. Subir los archivos

Desde la carpeta del ejercicio, en PowerShell:

```powershell
git init
git add index.html estilos.css README.md
git commit -m "Pagina inicial"
git branch -M main
git remote add origin https://github.com/<usuario>/publicacion-github.git
git push -u origin main
```

## 3. Activar Pages

1. En el repo, ir a **Settings** > **Pages**
2. En **Source**, elegir **Deploy from a branch**
3. **Branch**: `main`, carpeta `/ (root)`
4. **Save**

## 4. Acceder al sitio

Tras 1-2 minutos, la pagina estara disponible en:

```
https://<usuario>.github.io/publicacion-github/
```

## Comandos utiles para actualizaciones futuras

```powershell
git add .
git commit -m "Mensaje del cambio"
git push
```

GitHub Pages republicara automaticamente cada vez que se haga push a `main`.
