# URL Shortener

A modern, full-stack URL shortener application built with React and Node.js. Transform long URLs into short, shareable links with a beautiful, responsive interface.

## ✨ Features

- **URL Shortening**: Convert long URLs into short, memorable links
- **Modern UI**: Clean, responsive design with Material-UI components
- **Dark/Light Theme**: Toggle between dark and light modes
- **Real-time Validation**: Instant URL validation and feedback
- **Copy to Clipboard**: One-click copying of shortened URLs
- **Analytics Ready**: Backend structure supports future analytics features

## 🚀 Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Material-UI (MUI)** - Professional UI components
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Inter Font** - Modern typography

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database for URL storage
- **Mongoose** - MongoDB object modeling
- **nanoid** - Unique ID generation for short URLs
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
url-shortener/
├── backend/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── .env             # Environment variables
│   ├── db.js            # Database connection
│   ├── server.js        # Express server
│   └── package.json     # Backend dependencies
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Page components
│   │   ├── App.js       # Main app component
│   │   └── theme.js     # Theme configuration
│   └── package.json     # Frontend dependencies
└── README.md            # Project documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/Vijaykalyan23/url-shortener.git
cd url-shortener
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/urlShortener
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB installation
mongod
```

### 5. Run the Application

**Start Backend Server:**
```bash
cd backend
npm start
```
Backend will run on `http://localhost:5000`

**Start Frontend Server:**
```bash
cd frontend
npm start
```
Frontend will run on `http://localhost:3000`

## 🎯 Usage

1. **Open the Application**: Navigate to `http://localhost:3000`
2. **Enter a URL**: Paste or type a long URL in the input field
3. **Shorten**: Click the "Shorten URL" button
4. **Copy & Share**: Use the copy button to copy your shortened URL
5. **Theme Toggle**: Switch between light and dark modes using the theme toggle

## 🔧 API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/shorturls` | Create a shortened URL |
| GET | `/shorturls/:id` | Redirect to original URL |
| GET | `/shorturls` | Get all URLs (optional) |

### Example API Usage

**Shorten a URL:**
```bash
curl -X POST http://localhost:5000/shorturls \
  -H "Content-Type: application/json" \
  -d '{"originalUrl": "https://www.example.com/very/long/url"}'
```

**Response:**
```json
{
  "shortUrl": "http://localhost:5000/shorturls/abc123",
  "originalUrl": "https://www.example.com/very/long/url",
  "shortId": "abc123"
}
```

## 🎨 Customization

### Theme Configuration
Modify `frontend/src/theme.js` to customize colors, typography, and spacing.

### Environment Variables
- `PORT`: Backend server port (default: 5000)
- `MONGO_URI`: MongoDB connection string

## 🚀 Deployment

### Frontend Deployment (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy the 'build' folder
```

### Backend Deployment (Heroku/Railway)
1. Set environment variables in your hosting platform
2. Ensure MongoDB connection string is updated for production
3. Deploy the backend folder

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Vijay Kalyan**
- GitHub: [@Vijaykalyan23](https://github.com/Vijaykalyan23)

## 🙏 Acknowledgments

- Material-UI for the beautiful components
- Create React App for the frontend boilerplate
- Express.js community for excellent documentation
- MongoDB for reliable data storage

---

⭐ If you found this project helpful, please give it a star on GitHub!
