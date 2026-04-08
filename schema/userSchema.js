
// import sql from "mssql";
// import bcrypt from "bcrypt";

// const dbConfig = {
//   user: "Interview",
//   password: "123456",
//   server: "13.127.84.161",
//   database: "Soxo_Interview",
//   options: { encrypt: false, trustServerCertificate: true },
// };

// // Function to insert user into SQL
// export const userModel = async (user) => {
//   try {
//     const pool = await sql.connect(dbConfig);

//     const hashedPassword = await bcrypt.hash(user.password, 10);

//     const result = await pool
//       .request()
//       .input("Username", sql.NVarChar, user.username)
//       .input("Email", sql.NVarChar, user.email)
//       .input("Password", sql.NVarChar, hashedPassword)
//       .input("Contact", sql.NVarChar, user.contact)
//       .input("Role", sql.NVarChar, user.role)
//       .query(
//         `INSERT INTO Users (Username, Email, Password, Contact, Role)
//          OUTPUT INSERTED.Id
//          VALUES (@Username, @Email, @Password, @Contact, @Role)`
//       );

//     return result.recordset[0]; 
//   } catch (err) {
//     console.error("SQL Error:", err);
//     throw err;
//   }
// };

// export { dbConfig };



import { Schema, model } from "mongoose";

const userSchema = Schema({
    username: {
        type: String,
        required : true,
    },
    email: String,
    password: String,
    contact: String,
    role: String
})

const userModel = model("USER", userSchema)

export default userModel;