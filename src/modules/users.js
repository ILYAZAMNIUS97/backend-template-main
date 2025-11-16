const fs = require("fs");
const path = require("path");

function getUsers() {
  const usersPath = path.join(__dirname, "..", "data", "users.json");
  try {
    const usersData = fs.readFileSync(usersPath, "utf8");
    return usersData;
  } catch (error) {
    throw error;
  }
}

module.exports = { getUsers };
