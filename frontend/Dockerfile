# Imagen de desarrollo (no usar en producción)
# La imagen oficial trae pnpm; Node lo instala el propio pnpm
FROM ghcr.io/pnpm/pnpm:12.26.0

RUN pnpm runtime set node 24 -g

# Usuario sin privilegios; node_modules se crea aquí para que el volumen lo herede
RUN useradd --create-home --uid 1000 app \
    && mkdir -p /app/node_modules /home/app/.pnpm-store \
    && chown -R app:app /app /home/app
USER app
WORKDIR /app
ENV CI=true

COPY --chown=app:app package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY --chown=app:app . .

EXPOSE 5173
# El install al arrancar actualiza el volumen cuando cambian las dependencias
CMD ["sh", "-c", "pnpm install --frozen-lockfile && pnpm dev"]
