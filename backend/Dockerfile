# Imagen de desarrollo (no usar en producción)
FROM python:3.13-slim

COPY --from=ghcr.io/astral-sh/uv:0.13.5 /uv /uvx /bin/

# El entorno virtual queda fuera de /app para que el código montado no lo tape
ENV UV_PROJECT_ENVIRONMENT=/home/app/venv \
    UV_PYTHON_DOWNLOADS=never \
    UV_LINK_MODE=copy \
    PYTHONDONTWRITEBYTECODE=1

RUN useradd --create-home --uid 1000 app
USER app
WORKDIR /app

COPY --chown=app:app pyproject.toml uv.lock ./
RUN uv sync --locked

COPY --chown=app:app . .

EXPOSE 8000
CMD ["uv", "run", "--locked", "fastapi", "dev", "app/main.py", "--host", "0.0.0.0", "--port", "8000"]
