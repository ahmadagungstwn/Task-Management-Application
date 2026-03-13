# Product Requirements Document (PRD)
# Task Management Application

---

## 1. Product Overview

Task Management Application adalah aplikasi berbasis web yang digunakan untuk mengelola tugas dalam sebuah proyek. Sistem ini memungkinkan pengguna untuk membuat proyek, menambahkan tugas, menetapkan tugas kepada anggota tim, serta memantau progres pekerjaan secara terorganisir.

Aplikasi ini membantu tim meningkatkan produktivitas, kolaborasi, dan transparansi dalam proses pengerjaan proyek.

---

## 2. Objectives

Tujuan utama dari sistem ini adalah:

- Mempermudah pengelolaan tugas dalam proyek
- Membantu tim memonitor progres pekerjaan
- Meningkatkan kolaborasi antar anggota tim
- Mengorganisir tugas berdasarkan status dan prioritas

---

## 3. Target Users

Target pengguna dari sistem ini adalah:

- Tim developer
- Project manager
- Startup team
- Freelancer
- Mahasiswa yang mengerjakan project bersama

---

## 4. Core Features

### 1. User Authentication

Pengguna dapat membuat akun dan login ke dalam sistem.

Fitur:
- Register
- Login
- Logout

---

### 2. Project Management

Pengguna dapat membuat dan mengelola proyek.

Fitur:
- Membuat project baru
- Mengedit project
- Menghapus project
- Melihat daftar project

---

### 3. Task Management

Pengguna dapat membuat dan mengelola task dalam project.

Fitur:
- Membuat task
- Mengedit task
- Menghapus task
- Menetapkan task ke user
- Mengatur prioritas task
- Menentukan deadline task

---

### 4. Task Status Tracking

Task memiliki beberapa status untuk memantau progres pekerjaan.

Status task:
- Todo
- In Progress
- Review
- Done

---

### 5. Task Comments

Pengguna dapat menambahkan komentar pada task untuk komunikasi antar tim.

Fitur:
- Menambahkan komentar
- Melihat riwayat komentar

---

### 6. Dashboard

Dashboard menampilkan ringkasan aktivitas sistem.

Informasi yang ditampilkan:
- Jumlah project
- Jumlah task
- Task yang sedang dikerjakan
- Task yang sudah selesai

---

## 5. UI / UX Design

### Theme

Sistem antarmuka menggunakan **Dark Mode sebagai default theme** untuk memberikan tampilan modern serta mengurangi kelelahan mata pengguna saat bekerja dalam waktu lama.

### Layout Structure

Struktur tampilan aplikasi terdiri dari:

**Sidebar Navigation**
- Dashboard
- Projects
- Tasks
- Users

**Top Navigation**
- User profile
- Notification
- Logout

**Main Content**
- Data tables
- Forms
- Task board (kanban)

---

## 6. System Modules

Modul utama dalam sistem:

1. Authentication Module
2. Project Management Module
3. Task Management Module
4. Comment System Module
5. Dashboard Module

---

## 7. Entity Relationship Diagram (ERD)

Diagram ini menggambarkan struktur database dan relasi antar tabel dalam sistem Task Management.

---

### Table: users

| Field | Type | Key |
|------|------|-----|
| id | int | PK |
| name | string | |
| email | string | |
| password | string | |
| created_at | datetime | |

---

### Table: projects

| Field | Type | Key |
|------|------|-----|
| id | int | PK |
| name | string | |
| description | text | |
| created_by | int | FK |
| created_at | datetime | |

---

### Table: tasks

| Field | Type | Key |
|------|------|-----|
| id | int | PK |
| project_id | int | FK |
| title | string | |
| description | text | |
| status | string | |
| priority | string | |
| due_date | date | |
| assigned_to | int | FK |
| created_at | datetime | |

---

### Table: comments

| Field | Type | Key |
|------|------|-----|
| id | int | PK |
| task_id | int | FK |
| user_id | int | FK |
| comment | text | |
| created_at | datetime | |

---

## Relasi Antar Tabel

**Projects → Tasks**  
Satu project dapat memiliki banyak task. *(One-to-Many)*

**Users → Tasks**  
Satu user dapat memiliki banyak task yang ditugaskan kepadanya. *(One-to-Many)*

**Tasks → Comments**  
Satu task dapat memiliki banyak komentar. *(One-to-Many)*

**Users → Comments**  
Satu user dapat membuat banyak komentar pada task. *(One-to-Many)*

---

## Deskripsi Tabel

**users**  
Menyimpan data pengguna yang menggunakan sistem.

**projects**  
Menyimpan daftar project yang dikelola dalam sistem.

**tasks**  
Menyimpan tugas yang harus diselesaikan dalam project.

**comments**  
Menyimpan diskusi atau catatan yang berkaitan dengan task.

---

## 8. Development Phases

Tahapan pengembangan sistem dari awal hingga deployment.

---

### Development Flow

**1. Start**

---

**2. Planning**

- Analisis kebutuhan sistem
- Desain database
- Penyusunan PRD
- Perancangan arsitektur aplikasi

---

**3. Development**

### Frontend Development

- Dashboard UI
- Project list page
- Task board (kanban)
- Create task form
- Task detail page
- Comment interface

### Backend Development

- Authentication API
- Projects API
- Tasks API
- Comments API
- Task assignment logic
- Data validation

---

**4. Integration**

- Menghubungkan UI dengan API
- Sinkronisasi data frontend dan backend
- Update status task secara real-time

---

**5. Testing**

- User Acceptance Testing (UAT)
- Bug fixing
- Validasi fitur sesuai PRD

---

**6. Deployment**

- Deploy aplikasi ke server
- Konfigurasi database
- Setup environment
- Monitoring sistem

---

**7. Selesai**

---

## 9. Future Improvements

Pengembangan fitur di masa depan:

- Drag and drop kanban board
- Real-time task update
- Notification system
- File attachment pada task
- Activity log
- Mobile responsive optimization

---
