// Use this middleware to validate an array of user IDs in the request body


// const mongoose = require("mongoose");
// const User = require("../Model/USer");

// const validateUsersArray = (ids) => {
//   return async (req, res, next) => {
//     try {

//       // 1️⃣ Must be a non-empty array
//       if (!Array.isArray(ids) || ids.length === 0) {
//         return res.status(400).json({
//           message: `${fieldName} must be a non-empty array`
//         });
//       }

//       // 2️⃣ Validate ObjectId format
//       const invalidFormatIds = ids.filter(
//         id => !mongoose.Types.ObjectId.isValid(id)
//       );

//       if (invalidFormatIds.length > 0) {
//         return res.status(400).json({
//           message: "Some IDs have invalid format",
//           invalidFormatIds
//         });
//       }

//       // 3️⃣ Fetch users in ONE query
//       const users = await User.find({
//         _id: { $in: ids }
//       }).select("_id");

//       // 4️⃣ Detect missing users
//       if (users.length !== ids.length) {
//         const foundIds = users.map(u => u._id.toString());

//         const missingIds = ids.filter(
//           id => !foundIds.includes(id)
//         );

//         return res.status(400).json({
//           message: "Some users do not exist",
//           missingIds
//         });
//       }

//       // 5️⃣ Attach validated data
//       req.validatedUserIds = ids;
//       req.validatedUsers = users;

//       return next(); // ✅ IMPORTANT
//     } catch (err) {
//       return res.status(500).json({
//         message: "Server error during user validation",
//         error: err.message
//       });
//     }
//   };
// };

// module.exports = validateUsersArray;