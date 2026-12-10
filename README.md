# Auto Garage Services - MERN Stack Application

A full-stack auto garage services website built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring **bilingual support** for English and Sinhala languages.

## 🌟 Features

- ✅ **Full MERN Stack** (MongoDB, Express, React, Node.js)
- 🌐 **Bilingual Support** - English and Sinhala (සිංහල)
- 🎨 **Modern UI** with Tailwind CSS
- ⚡ **Fast Development** with Vite
- 🔄 **Smooth Animations** with Framer Motion
- 📱 **Fully Responsive** Design
- 🔥 **Hot Toast Notifications**
- 🎯 **RESTful API**

## 📁 Project Structure

```
auto_garage_services/
├── backend/                 # Node.js + Express Backend
│   ├── models/             # MongoDB Models
│   ├── routes/             # API Routes
│   ├── server.js           # Entry Point
│   ├── package.json
│   └── .env
│
└── frontend/               # React Frontend
    ├── src/
    │   ├── api/           # API Integration
    │   ├── components/    # Reusable Components
    │   ├── i18n/         # Internationalization
    │   │   ├── locales/  # Translation Files
    │   │   │   ├── en.json  (English)
    │   │   │   └── si.json  (Sinhala)
    │   │   └── i18n.js
    │   ├── pages/        # Page Components
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

#### 1. Clone the repository

```bash
cd auto_garage_services
```

#### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/auto_garage
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

#### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🌍 Language Support

The application supports two languages:

- **English** (Default)
- **Sinhala** (සිංහල)

### How to Switch Languages

Click the language switcher button in the navigation bar:
- 🇬🇧 English → Click to switch to සිංහල
- 🇱🇰 සිංහල → Click to switch to English

The selected language is automatically saved in `localStorage`.

### Adding More Translations

To add more translations:

1. Open `frontend/src/i18n/locales/en.json` (English)
2. Open `frontend/src/i18n/locales/si.json` (Sinhala)
3. Add your new translation keys
4. Use in components with `t('your.key')`

Example:
```javascript
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();

  return <h1>{t('nav.home')}</h1>;
}
```

## 📡 API Endpoints

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `GET /api/services/category/:category` - Get services by category
- `POST /api/services` - Create new service
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Appointments
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `POST /api/appointments` - Create new appointment
- `PATCH /api/appointments/:id/status` - Update appointment status
- `DELETE /api/appointments/:id` - Delete appointment

### Contact
- `GET /api/contact` - Get all contact messages
- `GET /api/contact/:id` - Get contact by ID
- `POST /api/contact` - Submit contact form
- `PATCH /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

## 🎨 Technologies Used

### Frontend
- React 18
- React Router DOM
- i18next (Internationalization)
- Tailwind CSS
- Framer Motion
- Axios
- React Icons
- React Hot Toast
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

## 📱 Pages

1. **Home** - Hero section with services overview
2. **Services** - Detailed services listing
3. **About** - Company information
4. **Gallery** - Project showcase
5. **Contact** - Contact form with backend integration

## 🔧 Scripts

### Backend
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
```

### Frontend
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## 🌐 MongoDB Setup

### Using MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get your connection string
4. Update `MONGODB_URI` in backend `.env`

### Using Local MongoDB

```bash
# Make sure MongoDB is installed and running
mongod

# Update .env
MONGODB_URI=mongodb://localhost:27017/auto_garage
```

## 📝 License

This project is open source and available for use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💡 Tips

- Language preference is saved in browser localStorage
- All text content supports both English and Sinhala
- Backend models support bilingual content storage
- Use `t('translation.key')` for all user-facing text

---

**Built with ❤️ using MERN Stack + i18next for perfect bilingual support!**
