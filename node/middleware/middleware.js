// 1. Application-Level Middleware

// Example:

// app.use((req,res,next)=>{
//    console.log("global middleware");
//    next();
// })

// Runs for:

// ALL routes

// Example:

// /
// /user
// /admin
// /products
// 2. Route-Level Middleware

// Example:

// app.get('/user', middleware, handler)

// Runs only for:

// GET /user
// 3. Router-Level Middleware (Your Current Code)

// Example:

// const router = express.Router();

// router.get('/user', middleware, handler)

// Used when routes are separated into modules/files.

// Why Router Exists

// In large projects:

// routes/
//    userRoutes.js
//    adminRoutes.js
//    productRoutes.js

// Instead of putting everything in one file.

// Real Industry Example
// userRoutes.js
// const router = express.Router();

// router.get('/profile', getProfile);
// router.get('/orders', getOrders);

// module.exports = router;
// app.js
// const userRoutes = require('./routes/userRoutes');

// app.use('/user', userRoutes);