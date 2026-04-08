// import sql from "mssql";
// import { userModel, dbConfig } from "../schema/userSchema.js";

// // CREATE USER
// export const userCreate = async (req, res) => {
//   try {
//     const { username, email, password, confirmPassword, contact, role } = req.body;

//     if (!username || !email || !password || !confirmPassword || !contact || !role) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     if (password !== confirmPassword) {
//       return res.status(400).json({ success: false, message: "Passwords do not match" });
//     }

//     const user = { username, email, password, contact, role };
//     const inserted = await userModel(user);

//     res.status(201).json({
//       success: true,
//       message: "User created successfully",
//       data: {
//         id: inserted.Id,
//         username,
//         email,
//         contact,
//         role,
//       },
//     });
//   } catch (error) {
//     console.error("USER CREATE ERROR:", error);
//     res.status(500).json({ success: false, message: "Failed to create User" });
//   }
// };

// // GET ALL USERS
// export const userGet = async (req, res) => {
//   try {
//     const pool = await sql.connect(dbConfig);
//     const users = await pool.request().query(
//       "SELECT Id, Username, Email, Contact, Role FROM Users"
//     );
//     res.status(200).json({ success: true, users: users.recordset });
//   } catch (error) {
//     console.log("USER GET ERROR:", error);
//     res.status(500).json({ success: false, message: "Failed to fetch users" });
//   }
// };

// // GET USER BY ID
// export const userGetById = async (req, res) => {
//   try {
//     const id = req.query.id;
//     if (!id) return res.status(400).json({ success: false, message: "ID is required" });

//     const pool = await sql.connect(dbConfig);
//     const result = await pool
//       .request()
//       .input("Id", sql.Int, id)
//       .query("SELECT Id, Username, Email, Contact, Role FROM Users WHERE Id = @Id");

//     if (result.recordset.length === 0)
//       return res.status(404).json({ success: false, message: "User not found" });

//     res.status(200).json({ success: true, user: result.recordset[0] });
//   } catch (error) {
//     console.log("USER GET BY ID ERROR:", error);
//     res.status(500).json({ success: false, message: "Failed to fetch user" });
//   }
// };

// // UPDATE USER
// export const userUpdate = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const { username, email, contact, role } = req.body;

//     const pool = await sql.connect(dbConfig);
//     await pool
//       .request()
//       .input("Id", sql.Int, id)
//       .input("Username", sql.NVarChar, username)
//       .input("Email", sql.NVarChar, email)
//       .input("Contact", sql.NVarChar, contact)
//       .input("Role", sql.NVarChar, role)
//       .query(
//         `UPDATE Users 
//          SET Username = @Username, Email = @Email, Contact = @Contact, Role = @Role
//          WHERE Id = @Id`
//       );

//     res.status(200).json({ success: true, message: "User updated successfully" });
//   } catch (error) {
//     console.log("USER UPDATE ERROR:", error);
//     res.status(500).json({ success: false, message: "Failed to update user" });
//   }
// };

// // DELETE USER
// export const userDelete = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const pool = await sql.connect(dbConfig);
//     await pool.request().input("Id", sql.Int, id).query("DELETE FROM Users WHERE Id = @Id");

//     res.status(200).json({ success: true, message: "User deleted successfully" });
//   } catch (error) {
//     console.log("USER DELETE ERROR:", error);
//     res.status(500).json({ success: false, message: "Failed to delete user" });
//   }
// };


import userModel from "../schema/userSchema.js";
import bcrypt from "bcrypt";
export const userCreate = async (req, res) => {
  try {
    const { password, confirmPassword, email, username, contact, role } = req.body;

    // Validate required fields
    if (!password || !confirmPassword || !email || !username || !contact || !role) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Password match check
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match"
      });
    }

    // Check existing user
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered"
      });
    }

    // Hash password (use 10 rounds)
    const encryptedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      email,
      username,
      contact,
      role,
      password: encryptedPassword
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: newUser
    });

  } catch (error) {
    console.log("USER CREATE ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create User"
    });
  }
};
// GET ALL USERS
export const userGet = async (req, res) => {
  try {
    const users = await userModel.find().select("-password"); // Exclude password
    res.status(200).json({ success: true, users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to fetch users" });
  }
};

// GET USER BY ID
export const userGetById = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    res.status(200).json({ success: true, user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to fetch user" });
  }
};

// UPDATE USER
export const userUpdate = async (req, res) => {
  try {
    const id = req.params.id;
    await userModel.findByIdAndUpdate(id, req.body);
    res.status(200).json({ success: true, message: "User updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to update user" });
  }
};

// DELETE USER
export const userDelete = async (req, res) => {
  try {
    const id = req.params.id;
    await userModel.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to delete user" });
  }
};
