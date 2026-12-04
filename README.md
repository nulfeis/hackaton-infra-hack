# hackinfrafuturo-practice

Este repositorio es un **campo de práctica**. No tiene código importante: sirve para que aprendas, paso a paso, la forma en que vamos a trabajar juntos en el hackathon.

Al terminar, habrás hecho esto:

1. Instalar **Git** en tu computadora.
2. Conectar tu computadora con tu cuenta de **GitHub**.
3. Descargar este repo (*clonar*).
4. Hacer un cambio, guardarlo (*commit*) y subirlo (*push*).
5. Pedir que tu cambio se acepte (*Pull Request*).

> 💡 **Tip:** No tienes que hacerlo solo. Abre **Claude** y pídele que te guíe paso a paso. Al final de este documento hay frases que puedes copiar y pegar.

---

## Entorno de desarrollo

Requisitos: Git y Docker (con Docker Compose).

> **Windows:** clona el repo **dentro de WSL** (por ejemplo en `~/proyectos`), no en `/mnt/c/...`. Si no, la recarga automática falla o va muy lenta.
> Si igual trabajas desde una carpeta de Windows, crea un `.env` (copia de `.env.example`) con `WATCH_POLLING=true` y vuelve a correr `docker compose up`.

```
docker compose up
```

| Servicio | Dirección |
|---|---|
| Frontend (React + Vite) | <http://localhost:5173> |
| Backend (FastAPI) | <http://localhost:8000/docs> |
| Postgres | `localhost:5432` (usuario, clave y base: `app`) |

El código de `backend/` y `frontend/` se recarga solo al guardar. Desde el frontend, el backend se llama con `/api/...`.

| Quiero... | Comando |
|---|---|
| Correr los tests del backend | `docker compose exec backend uv run pytest` |
| Agregar un paquete de Python | `docker compose exec backend uv add <paquete>` |
| Agregar un paquete del front | `docker compose exec frontend pnpm add <paquete>` |
| Aplicar dependencias tras un `git pull` | `docker compose up --build` |
| Apagar | `docker compose down` |
| Apagar y **borrar la base de datos** | `docker compose down -v` |

Usa siempre `uv` y `pnpm` (no `pip` ni `npm`). Para cambiar puertos o credenciales, copia `.env.example` a `.env`.

---

## Glosario rápido

| Palabra | Qué significa en simple |
|---|---|
| **Git** | Programa que guarda el historial de cambios de un proyecto, como un "control de cambios" de Word, pero más potente. |
| **GitHub** | Página web donde guardamos el proyecto en la nube para que ambos podamos trabajar en él. |
| **Repositorio (repo)** | La carpeta del proyecto, con todo su historial. |
| **Clonar** | Descargar el repo de GitHub a tu computadora. |
| **Rama (branch)** | Una copia paralela del proyecto donde pruebas cambios sin afectar lo principal. |
| **`main`** | La rama principal. Es la versión "oficial". **Está protegida: no se puede subir nada directo.** |
| **Commit** | Guardar un cambio con una nota que explica qué hiciste. |
| **Push** | Subir tus commits de tu computadora a GitHub. |
| **Pull Request (PR)** | Una solicitud para que tu cambio se junte con `main`. Otra persona lo revisa y lo aprueba. |
| **Merge** | Juntar tu cambio aprobado con `main`. |

---

## Paso 0: Prepara a Claude como tu guía

Abre Claude (Claude Code o la app) y dile algo como:

> "Voy a practicar Git y GitHub por primera vez. No sé programar. Guíame paso a paso, explícame con palabras simples qué hace cada comando antes de que lo ejecute, y no me saltes pasos."

Durante todo el proceso, **si algo no entiendes o sale un error, copia el mensaje y pégaselo a Claude.**

---

## Paso 1: Crea tu cuenta de GitHub

1. Entra a <https://github.com> y crea una cuenta gratuita.
2. Avísale a tu compañero tu **nombre de usuario** de GitHub. Con eso te invitará al repo.
3. Revisa tu correo y **acepta la invitación** al repositorio.

## Paso 2: Instala Git

Pídele a Claude: *"Ayúdame a instalar Git en mi computadora (Windows / Mac)."*

Para comprobar que quedó bien, abre la terminal y escribe:

```
git --version
```

Si te responde con un número de versión, listo ✅.

## Paso 3: Presenta tu computadora a Git

Git necesita saber quién eres para firmar tus cambios. Pídele a Claude que te ayude a configurar tu nombre y correo (los mismos de tu cuenta de GitHub):

```
git config --global user.name "Tu Nombre"
git config --global user.email "tu-correo@ejemplo.com"
```

## Paso 4: Conecta tu computadora con GitHub

La forma más fácil es con la herramienta **GitHub CLI** (`gh`). Pídele a Claude: *"Ayúdame a instalar GitHub CLI y a iniciar sesión con `gh auth login`."*

Verifica con:

```
gh auth status
```

## Paso 5: Clona el repo

Esto descarga el proyecto a tu computadora:

```
gh repo clone nulfeis/hackinfrafuturo-practice
cd hackinfrafuturo-practice
```

(Tu compañero te dirá cuál es el usuario correcto.)

## Paso 6: Crea tu propia rama

Nunca se trabaja directo en `main`. Crea una rama con tu nombre:

```
git checkout -b practica-tunombre
```

## Paso 7: Haz un cambio

1. Abre este archivo (`README.md`) en cualquier editor de texto.
2. Baja hasta la sección **"Registro de practicantes"** al final.
3. Agrega una línea con tu nombre y una frase, por ejemplo:
   `- Ana: ¡Ya instalé Git y estoy lista para el hackathon!`
4. Guarda el archivo.

## Paso 8: Guarda tu cambio (commit)

```
git add README.md
git commit -m "Agrego mi nombre al registro de practicantes"
```

> `git add` = "prepara este archivo para guardar". `git commit` = "guárdalo con esta nota".

## Paso 9: Sube tu cambio (push)

```
git push -u origin practica-tunombre
```

## Paso 10: Abre un Pull Request

```
gh pr create --fill
```

O entra a la página del repo en GitHub y pulsa el botón verde **"Compare & pull request"**.

Luego avisa a tu compañero para que lo revise y lo apruebe. Cuando se apruebe, pulsa **"Merge pull request"**. 🎉

## Paso 11: Actualiza tu computadora

Después del merge, `main` en GitHub ya tiene tu cambio. Para traerlo a tu computadora:

```
git checkout main
git pull
```

---

## ¿Y si intento subir directo a `main`?

Inténtalo a propósito (¡es parte de la práctica!). GitHub lo va a **rechazar**. Eso es lo esperado: `main` está protegida y todo cambio tiene que pasar por un Pull Request.

---

## Frases útiles para pedirle a Claude

- "Explícame qué hace este comando antes de ejecutarlo."
- "Me salió este error, ¿qué significa y cómo lo arreglo?" *(pega el error)*
- "¿En qué rama estoy y qué cambios tengo pendientes?"
- "Revisa mi cambio antes de hacer commit y dime si se ve bien."
- "Ayúdame a escribir un buen mensaje de commit."
- "Dame un resumen de lo que hemos hecho hasta ahora."

---

## Registro de practicantes

Agrega tu línea aquí abajo 👇

- *(tu compañero)*: Repo creado, ¡bienvenido!
- DaierLK: ¡Ya configuré Git y GitHub y estoy listo para el hackathon!
- nulfeis: ¡Listo para el hackathon!
