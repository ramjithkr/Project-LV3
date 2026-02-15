client
│
├── node_modules
│
├── public
│   ├── index.html
│   ├── favicon.ico
│   └── assets
│       └── images
│
├── src
│   │
│   ├── api
│   │   └── admin.api.js
│   │   ├── auth.api.js
│   │   ├── axios.js
│   │   ├── user.api.js
│   │
│   ├── app
│   │   └── rootReducer.js
│   │   ├── store.js
│   │
│   ├── components
│   │   ├── common
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── Modal.jsx
│   │   │
│   │   ├── layout
│   │   │   └── AdminSidebar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │
│   │   └── protected
│   │       └── AdminProtectedRoute.jsx
│   │       ├── UserProtectedRoute.jsx
│   │
│   ├── features
│   │   ├── admin
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminLogin.jsx
│   │       └── adminSlice.js
│   │       ├── ManageUsers.jsx


│   │   ├── auth
│   │   │   └── authSlice.js
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │
│   │   ├── user
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── userSlice.js

│   │
│   ├── hooks
│   │   ├── useAuth.js
│   │   └── useDebounce.js
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── Unauthorized.jsx
│   │
│   ├── routes
│   │   └── AppRoutes.jsx
│   │   ├── AdminRoutes.jsx
│   │   ├── UserRoutes.jsx
│   │
│   ├── services
│   │   └── admin.service.js
│   │   ├── auth.service.js
│   │   ├── user.service.js
│   │
│   │
│   ├── utils
│   │   ├── constants.js
│   │   ├── helpers.js
│   │   └── toast.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── package-lock.json
