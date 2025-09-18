FROM node:20-alpine

WORKDIR /app

RUN addgroup --system --gid 1001 app
RUN adduser --system --uid 1001 app-user

COPY --chown=app-user:app package*.json ./
RUN npm ci

COPY --chown=app-user:app . .

# USER app-user
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]