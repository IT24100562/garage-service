# 🚀 Quick Start Guide

## Get Your Bilingual Auto Garage Website Running in 3 Steps!

### Step 1: Install Dependencies

**Windows:**
```bash
setup.bat
```

**Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

**OR manually:**
```bash
# Install root dependencies
npm install

# Install all dependencies (backend + frontend)
npm run install-all
```

### Step 2: Configure MongoDB

**Option A: Use MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `backend/.env`:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```

**Option B: Use Local MongoDB**
1. Make sure MongoDB is installed
2. Start MongoDB: `mongod`
3. Keep default in `backend/.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/auto_garage
   ```

### Step 3: Start the Application

**Option 1: Run both together (Recommended)**
```bash
npm run dev
```

**Option 2: Run separately**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

## 🌐 Access Your Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## 🌍 Language Switching

The website supports **English** and **Sinhala**:

- Look for the language switcher in the navigation bar
- Click it to toggle between:
  - 🇬🇧 English
  - 🇱🇰 සිංහල (Sinhala)
- Your preference is automatically saved!

## 📝 What's Included?

✅ Full MERN Stack (MongoDB, Express, React, Node.js)
✅ Bilingual Support (English & Sinhala)
✅ Modern UI with Tailwind CSS
✅ Smooth Animations
✅ Fully Responsive
✅ Contact Form with Backend
✅ Services Management
✅ Gallery
✅ About Page

## 🎯 Next Steps

1. **Customize Content:**
   - Edit translations in `frontend/src/i18n/locales/`
   - Update services, images, and content

2. **Add Your Images:**
   - Replace placeholder images with your own
   - Store in `frontend/public/` or use a CDN

3. **Configure Contact Details:**
   - Update phone numbers, addresses in translation files
   - Connect WhatsApp links

4. **Deploy:**
   - Backend: Heroku, Render, Railway
   - Frontend: Vercel, Netlify
   - Database: MongoDB Atlas

## 🆘 Troubleshooting

### MongoDB Connection Error?
- Make sure MongoDB is running
- Check MONGODB_URI in backend/.env

### Port Already in Use?
- Backend (5000): Change PORT in backend/.env
- Frontend (3000): Update in frontend/vite.config.js

### Dependencies Error?
```bash
cd backend && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

## 📞 Need Help?

Check the main README.md for detailed documentation!

---

**Happy Coding! 🎉**
Your bilingual auto garage website is ready to go! 🚗✨
