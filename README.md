A fullstack Node.js website exploring tulip varieties and tulip‑growing regions.  
Built using **Express**, **EJS**, **modular routers**, **dynamic data**, and **responsive CSS**.

---

## 🌐 Live Features

### ✔ Home Page  
Static content + interactive JavaScript button.

### ✔ Top‑Level Pages  
- `/tulips` — list of tulip varieties  
- `/regions` — list of tulip‑growing regions  

### ✔ Dynamic Subpages  
- `/tulips/:slug` — details for each tulip  
- `/regions/:slug` — details for each region  

Each subpage:
- Uses shared templates  
- Receives data via locals  
- Uses conditional logic  
- Dynamically changes theme colors  
- Includes images + background‑images  

---

## 📁 Project Structure

```
tulip-website/
│
├── index.js
├── package.json
├── .env
├── .gitignore
│
├── routes/
│   ├── tulips.js
│   └── regions.js
│
├── data/
│   └── tulips.js
│
├── views/
│   ├── pages/
│   │   ├── home.ejs
│   │   ├── tulips.ejs
│   │   ├── tulip-details.ejs
│   │   ├── regions.ejs
│   │   └── region-details.ejs
│   └── partials/
│       ├── header.ejs
│       ├── nav.ejs
│       └── footer.ejs
│
└── public/
    ├── styles/
    │   └── main.css
    ├── images/
    └── scripts/
        └── button.js
```

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express |
| Templates | EJS |
| Styling | CSS3, responsive design, animations |
| Data | Local JS data files |
| Environment | dotenv |
| Static Files | Served via Express |

---

## 🚀 Installation & Running

### 1. Clone the repository
```sh
git clone 
cd tulip-website
```

### 2. Install dependencies
```sh
npm install
```

### 3. Start the server
```sh
npm start
```

### 4. Open in browser
```
http://localhost:3003
```

---

## 📜 License
This project is for educational purposes.

```
