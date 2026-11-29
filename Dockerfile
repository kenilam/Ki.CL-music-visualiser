# Music Visualiser image for Cloud Run: the built remote at /client and the tracks at /files. Ki.CL's server is
# the only caller.

FROM node:24-slim

WORKDIR /src

RUN corepack enable

COPY package.json yarn.lock .yarnrc.yml ./
COPY Client/package.json ./Client/
COPY Server/package.json ./Server/

# Dev dependencies are needed: the build uses Vite and the server runs on tsx.
RUN yarn install --immutable

COPY . .

RUN yarn build

ENV NODE_ENV=production

EXPOSE 8080

CMD ["yarn", "tsx", "--tsconfig", "Server/tsconfig.json", "Server/index.ts"]
