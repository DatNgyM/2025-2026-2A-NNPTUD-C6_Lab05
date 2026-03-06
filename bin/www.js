/**
 * File khởi chạy server (có thể dùng: node bin/www.js)
 */
const app = require("../app");
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
