# Simple Blog

โปรเจค Blog ด้วย React + NestJS + PostgreSQL

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: NestJS + TypeORM
- **Database**: PostgreSQL
- **Deploy**: Docker Compose

## โครงสร้างโปรเจค

```
simple-blog/
├── frontend/          # React app (port 80)
├── backend/           # NestJS API (port 3001)
├── docker-compose.yml
├── .env.example
└── .gitignore
```

## Features
- สมัครสมาชิก / เข้าสู่ระบบ (JWT Auth)
- ดูรายการ blog posts ทั้งหมด
- อ่านรายละเอียด post
- สร้าง / แก้ไข / ลบ post (ต้อง login และเป็นเจ้าของ)

---

## ขั้นตอน Deploy บน VPS

### 1. ติดตั้ง Docker บน VPS

```bash
# SSH เข้า VPS
ssh user@your-vps-ip

# ติดตั้ง Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
newgrp docker

# ติดตั้ง Docker Compose
sudo apt install docker-compose-plugin -y
```

### 2. Clone โปรเจค

```bash
git clone https://github.com/your-username/simple-blog.git
cd simple-blog
```

### 3. ตั้งค่า Environment Variables

```bash
cp .env.example .env
nano .env
```

แก้ไขค่าเหล่านี้:
```
DB_PASSWORD=รหัสผ่านแข็งๆ
JWT_SECRET=random_string_ยาวๆ_อย่างน้อย32ตัว
VITE_API_URL=http://your-vps-ip:3001/api
FRONTEND_URL=http://your-vps-ip
```

### 4. Build และ Start

```bash
docker compose up -d --build
```

### 5. ตรวจสอบว่า run ได้

```bash
docker compose ps         # ดูสถานะ containers
docker compose logs -f    # ดู logs
```

เปิด `http://your-vps-ip` ในเบราว์เซอร์

---

## Development (Local)

```bash
# Backend
cp backend/.env.example backend/.env
cd backend && npm install && npm run start:dev

# Frontend (terminal ใหม่)
cd frontend && npm install && npm run dev

# Database (ต้องมี Docker)
docker run -d -p 5432:5432 \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=simpleblog \
  postgres:16-alpine
```

Frontend: http://localhost:5173  
Backend API: http://localhost:3001/api

---

## API Endpoints

| Method | Path | Auth | คำอธิบาย |
|--------|------|------|---------|
| POST | /api/auth/register | No | สมัครสมาชิก |
| POST | /api/auth/login | No | เข้าสู่ระบบ |
| GET | /api/posts | No | รายการ posts ทั้งหมด |
| GET | /api/posts/:id | No | ดู post |
| POST | /api/posts | Yes | สร้าง post |
| PUT | /api/posts/:id | Yes | แก้ไข post |
| DELETE | /api/posts/:id | Yes | ลบ post |
