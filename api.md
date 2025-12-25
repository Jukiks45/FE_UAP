# 📦 UAP Software House Backend API

Backend API untuk aplikasi **Company Profile & Software House Service**  
Dibangun menggunakan **Laravel 12**, **JWT Authentication**, dan **Midtrans (Sandbox)**.

---

## 🚀 Tech Stack

- Laravel 12
- PHP 8.2
- MySQL
- JWT Auth (`php-open-source-saver/jwt-auth`)
- Midtrans Snap (Sandbox)
- File Storage (Image Upload)

---

## 🌐 Base URL

```

[http://localhost:8000/api](http://localhost:8000/api)

````

---

## 🔐 Authentication (JWT)

### 📌 Login
**POST** `/auth/login`

```json
{
  "email": "admin@admin.com",
  "password": "admin123"
}
````

**Response**

```json
{
  "access_token": "JWT_TOKEN",
  "token_type": "bearer",
  "expires_in": 3600
}
```

---

### 📌 Register (Client)

**POST** `/auth/register`

```json
{
  "name": "Client Test",
  "email": "client@test.com",
  "password": "password",
  "password_confirmation": "password"
}
```

---

### 📌 Get Current User

**GET** `/auth/me`

**Header**

```
Authorization: Bearer JWT_TOKEN
```

---

## 👤 User Roles

| Role   | Deskripsi                     |
| ------ | ----------------------------- |
| admin  | Kelola service, proyek, order |
| client | Order service & pembayaran    |
| public | Akses data tanpa login        |

---

## 🧾 SERVICES (JASA)

### 📌 Public List Services

**GET** `/services`

---

### 📌 Service Detail (Slug)

**GET** `/services/{slug}`

---

### 📌 Create Service (Admin)

**POST** `/services`

**Header**

```
Authorization: Bearer ADMIN_TOKEN
```

```json
{
  "nama": "Website Company Profile",
  "harga": 5000000,
  "deskripsi": "Pembuatan website company profile"
}
```

---

## 📦 ORDERS (TRANSAKSI)

### 📌 Create Order (Client)

**POST** `/orders`

**Header**

```
Authorization: Bearer CLIENT_TOKEN
```

```json
{
  "service_id": 1
}
```

---

### 📌 Client Orders

**GET** `/my-orders`

**Header**

```
Authorization: Bearer CLIENT_TOKEN
```

---

### 📌 Admin All Orders

**GET** `/orders`

**Header**

```
Authorization: Bearer ADMIN_TOKEN
```

---

## 💳 PAYMENT (MIDTRANS SANDBOX)

### 📌 Generate Snap Token

**POST** `/payments/{order_uuid}`

**Header**

```
Authorization: Bearer CLIENT_TOKEN
```

**Response**

```json
{
  "snap_token": "SNAP_TOKEN",
  "client_key": "MIDTRANS_CLIENT_KEY"
}
```

📌 `snap_token` digunakan di frontend React dengan `window.snap.pay()`.

---

### 📌 Payment Success Callback

**POST** `/payments/success`

```json
{
  "order_id": "ORDER_UUID"
}
```

---

## 🖼️ PROYEK (PORTFOLIO)

### 📌 Public List Proyek

**GET** `/proyek`

---

### 📌 Proyek Detail (Slug)

**GET** `/proyek/{slug}`

---

### 📌 Create Proyek (Admin + Image)

**POST** `/proyek`

**Header**

```
Authorization: Bearer ADMIN_TOKEN
```

**Body (multipart/form-data)**

| Key         | Type | Value           |
| ----------- | ---- | --------------- |
| judulProyek | text | Website UMM     |
| kategori    | text | Company Profile |
| deskripsi   | text | Website resmi   |
| image       | file | .jpg / .png     |

---

## 🧠 Identifier Strategy

| Entity  | Identifier |
| ------- | ---------- |
| Service | slug       |
| Proyek  | slug       |
| Order   | uuid       |

Digunakan untuk URL & akses data detail.

---

## 📁 File Upload

* Path: `storage/app/public/proyek`
* URL akses:

```
/storage/proyek/filename.jpg
```

---

## ✅ Status Order

| Status  | Deskripsi        |
| ------- | ---------------- |
| pending | Belum dibayar    |
| paid    | Berhasil dibayar |
| failed  | Gagal bayar      |

---

## 🧪 Testing

Seluruh endpoint dapat diuji menggunakan **Postman Collection**
(`UAP Software House Backend (FINAL FIX IMAGE)`)

---

## 🏁 Catatan

* Midtrans menggunakan **Sandbox Mode**
* Webhook tidak digunakan (redirect callback)
* Backend siap dikonsumsi frontend React

---

## 👨‍💻 Author

UAP Pemrograman Web
Universitas Muhammadiyah Malang

```
