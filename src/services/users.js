const USERS = require("../data/users");
const bcrypt = require('bcryptjs')
function findUserByUsername(username) {
  return USERS.find((u) => u.username === username);
}

function findUserById(id) {
  return USERS.find((u) => id === u.id);
}

async function createUser(userData) {
  const { username, password, displayName } = userData;
  const exist = findUserByUsername(userData.username);
  if (exist) throw new Error("Username already taken");

  const user = {
    id: "u" + (USERS.length + 1),
    username,
    passwordHash: await bcrypt.hash(password, 10),
    displayName: displayName + username,
    roles: ["user"],
  };
  USERS.push(user);
  console.log(USERS);
  return user;
}

module.exports = {
  findUserByUsername,
  createUser,
  findUserById,
};
