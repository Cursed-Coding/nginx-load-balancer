FROM node:17

WORKDIR /app

COPY server.js .
COPY index.html .
COPY package.json .

RUN npm install

EXPOSE 3300

CMD ["node","server.js"]