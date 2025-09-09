const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());

// 📂 Upload destination
const upload = multer({ dest: "uploads/" });

// 🔹 Upload route
app.post("/upload-photo/:uid", upload.single("photo"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const photoURL = `https://your-service.onrender.com/uploads/${req.file.filename}`;
  res.json({ success: true, photoURL });
});

// 📂 Serve uploaded images
app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT || 4000, () =>
  console.log("✅ Server running")
);
