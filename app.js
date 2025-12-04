const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
app.set("view engine", "ejs");
app.set("views", "./views");
app.use(express.static("public"));

// CẤU HÌNH MULTER
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// CHECK FILE (PNG + <1MB)
function fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext !== ".png") {
    return cb(new Error("Chỉ được upload file PNG!"));
  }
  cb(null, true);
}

const upload = multer({
  storage: storage,
  limits: { fileSize: 1 * 1024 * 1024 }, // <1MB
  fileFilter: fileFilter
});

// ROUTE TRANG CHỦ
app.get("/", (req, res) => {
  res.render("index", { error: null, images: [] });
});

// ROUTE UPLOAD
app.post("/upload", upload.array("photos", 10), (req, res) => {
  const filePaths = req.files.map(f => "/uploads/" + f.filename);
  res.render("index", { error: null, images: filePaths });
});

// XỬ LÝ LỖI MULTER
app.use((err, req, res, next) => {
  res.render("index", { error: err.message, images: [] });
});

app.listen(3000, () => console.log("Server chạy tại http://localhost:3000"));
