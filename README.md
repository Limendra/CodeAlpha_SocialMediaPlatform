# 🌐 CodeAlpha Social Media Platform

A Full Stack Social Media Web Application built using Node.js, Express.js, MongoDB, HTML, CSS, and JavaScript.

This project was developed as part of the CodeAlpha Full Stack Development Internship.

## 🚀 Features

* User Registration and Login Authentication
* JWT-based User Authentication
* User Profiles
* Create and View Posts
* Like Posts
* Comment on Posts
* Follow Users
* MongoDB Database Integration
* Responsive and Modern UI

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB

## 📁 Project Structure

```
CodeAlpha_SocialMediaPlatform
│
├── frontend
│   ├── css
│   ├── js
│   ├── index.html
│   ├── login.html
│   └── register.html
│
├── models
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
│
├── routes
│   ├── authRoutes.js
│   ├── postRoutes.js
│   └── commentRoutes.js
│
├── middleware
│
├── server.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/Limendra/CodeAlpha_SocialMediaPlatform.git
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```

### Run the Server

```bash
npm run dev
```

or

```bash
node server.js
```

The backend will run on:

```
http://localhost:5000
```

## 📌 API Features

* Authentication APIs
* User Management
* Post Creation and Retrieval
* Like System
* Comment System
* Follow System

## 👨‍💻 Author

**Limendra Singh Markam**

Developed as part of the CodeAlpha Full Stack Development Internship.
