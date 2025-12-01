const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Create Route
app.post("/create-user", (req, res) => {
  res.send("User Created Successfully");
});

// Read Route
app.get("/read-user", (req, res) => {
  res.send("User read successfully");
});

// update Route
app.put("/update-user", (req, res) => {
  res.send("User updated successfully");
});

// Delete Route
app.delete("/delete-user", (req, res) => {
  res.send("User deleted successfully");
});

// Get All Users
app.get("/all-users", (req, res) => {
  res.send("All users fetched successfully");
});

// Get User by ID
app.get("/user/:id", (req, res) => {
  res.send("User fetched by Id");
});

// User Login
app.post("/login", (req, res) => {
  res.send("User login successfully");
});

// User Logout
app.post("/logout", (req, res) => {
  res.send("User logout successfully");
});

// Change Password
app.put("/change-password", (req, res) => {
  res.send("Password changed successfully");
});

// Update Profile
app.put("/update-profile", (req, res) => {
  res, send("User profile updated successfully");
});

// Make Admin
app.put("/make-admin/:id", (req, res) => {
  res, send("User made admin successfully");
});

// Remove Admin
app.put("/remove-admin/:id", (req, res) => {
  res.send("Admin role remoned successfully");
});

// Search Users
app.get("/search-users", (req, res) => {
  res.send("User search completed successfully");
});

// Filter Users
app.get("/filter", (req, res) => {
  res.send("User filter completed successfully");
});

// Block User
app.patch("/block-user/:id", (req, res) => {
  res.send("User blocked successfully");
});

// Unblock User
app.patch("/unblock-user/:id", (req, res) => {
  res.send("User unblocked successfully");
});

// Verify Email
app.post("/verify-email", (req, res) => {
  res.send("Email verified successfully");
});

// Resend Verification
app.post("/resend-verification", (req, res) => {
  res.send("Verification email resent");
});

// Upload Profile Picture
app.post("/upload-profile-picture", (req, res) => {
  res.send("Profile picture uplodaded successfully");
});

// Delete Account
app.delete("/delete-account", (req, res) => {
  res.send("Account deleted successfully");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
