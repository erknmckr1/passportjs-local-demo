const passport = require("passport");
const { Strategy: LocalStrategy } = require("passport-local");
const bcrypt = require("bcryptjs");
const { findUserByUsername, findUserById } = require("../services/users");

// Local Strategy: username/password doğrulama
passport.use(
  new LocalStrategy(
    {
      usernameField: "username", // form alan adları
      passwordField: "password",
    },
    async (username, password, done) => {
      try {
        const user = await findUserByUsername(username); // DB veya service
        if (!user) {
          return done(null, false, { message: "User not found!" });
        }

        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
          return done(null, false, { message: "Wrong password" });
        }

        // doğrulama başarılı
        const { passwordHash, ...publicUser } = user;
        return done(null, publicUser);
      } catch (err) {
        return done(err);
      }
    }
  )
);

// Session akışı: sadece user.id'yi yaz
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Her request'te id'den user'ı çek → req.user
passport.deserializeUser(async (id, done) => {
  try {
    const user = await findUserById(id);
    const { passwordHash, ...publicUser } = user;
    done(null, publicUser);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;
