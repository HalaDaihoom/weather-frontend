# استخدم Node.js النسخة الخفيفة
FROM node:18-alpine

WORKDIR /app

# انسخ package.json الأول
COPY package*.json ./

# نزّل dependencies
RUN npm install

# انسخ باقي الملفات
COPY . .

# ابني الـ app
RUN npm run build

# شغّل production server
CMD ["npm", "run", "start"]
