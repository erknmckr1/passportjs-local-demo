const bcrypt = require('bcryptjs')
const USERS = [
  {
    id: "u1",
    username: "erkan",
    passwordHash: bcrypt.hashSync("123456", 10),
    displayName: "Erkan M.",
    roles: ["user"],
  },
];

module.exports = USERS
