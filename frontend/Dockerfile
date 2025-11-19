FROM node:18-alpine

WORKDIR /app

# نسخ ملفات التبعية
COPY package*.json ./
RUN npm install

# نسخ الكود المصدري
COPY . .

# المنفذ
EXPOSE 3000

# أمر التشغيل
CMD ["npm", "run", "dev"]