# 🛒 ShopForHome

An e-commerce web application built with a modern frontend and backend architecture. Users can browse products, manage carts, and place orders, while admins can manage inventory and products.

---

## 📂 Project Structure

```
shopforhome/
│
├── shopforhome-ui/     # Frontend (Angular)
└── shopforhome-api/    # Backend (Node.js / Express / etc.)
```

---

## 🚀 Features

### 👤 User Features

* User registration & login
* Browse products
* Add to cart
* Place orders

### 🔐 Admin Features

* Admin login
* Add / update / delete products
* Manage inventory

---

## 🔑 Admin Credentials

```
Email: admin@shopforhome.com
Password: Admin@123
```

> Note: Admin registration is disabled. Use the above credentials to log in.

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/shopforhome.git
cd shopforhome
```

---

### 2️⃣ Setup Frontend

```
cd shopforhome-ui
npm install
ng serve
```

Frontend will run on:

```
http://localhost:4200
```

---

### 3️⃣ Setup Backend

```
cd shopforhome-api
npm install
npm start
```

Backend will run on:

```
http://localhost:3000
```

---

## 🌐 Environment Variables

Create a `.env` file inside the backend folder:

```
PORT=3000
DB_URL=your_database_connection_string
JWT_SECRET=your_secret_key
```

---

## 🛠️ Technologies Used

* Frontend: Angular
* Backend: Node.js, Express
* Database: (MongoDB / MySQL / SQL Server - update accordingly)
* Authentication: JWT

---


## 📌 Notes

* Users must register/login to access the website.
* Admin panel is restricted and cannot be registered publicly.
* Ensure backend is running before starting frontend.

---

## 🤝 Contributing

Feel free to fork this repository and contribute!

---

## 📧 Contact

For any queries or issues, reach out to me.

---

⭐ If you like this project, give it a star on GitHub!
