# SheRise
 Features
🔐 User authentication (signup/login)
👩‍💻 Personalized user dashboard
📚 Access to learning/resources
💬 Community engagement features (posts/comments or forums)
📱 Responsive UI for mobile and desktop
⚡ RESTful API integration between frontend and backend
🛠️ Tech Stack

Frontend:

React.js
Axios
CSS / Tailwind
Vite

Backend:

Node.js
Express.js
MongoDB (Mongoose)

Other Tools:

JWT Authentication
dotenv for environment variables
CORS
she-rise/
│
├── client/        # React frontend
│   ├── src/
│   └── package.json
│
├── server/        # Node + Express backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
│
└── README.md
Installation &Setup
1.Clone Repository
git clone https://github.com/AbigaelCheptoo/she-rise.git
cd she-rise
2.Setup Backend

cd server
npm install
Create a .env file:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run Backend
npm run dev

3.Setup Frontend
cd she-rise
npm install

create a .env file:

PORT=3001
REACT_APP_API_URL=http://localhost:5000

Run frontend:
npm run dev

Contributing
Contributions are welcome!
Feel free to fork the repo and submit a pull request.


