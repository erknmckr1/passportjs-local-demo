require("dotenv").config();
const express = require("express");
const session = require("express-session");
const passport = require("./strategies/local.strategy"); // local strategy dosyan
const ensureSessionAuth = require("./middleware/auth"); // ← default export
const { createUser } = require("./services/users");

const app = express();
app.use(express.json());

// Session middleware: server-side oturum
app.use(
  session({
    secret: "supersecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true, // XSS'a karşı: JS erişemesin
    },
  })
);

// Passport’u ayağa kaldır + session ile bağla
app.use(passport.initialize());
app.use(passport.session());

app.post("/auth/register", async (req, res) => {
  try {
    const { username, password, displayName } = req.body || {};
    console.log(req.body);
    if (!username || !password)
      return res.status(400).json({ error: "username & password required" });

    const user = await createUser({ username, password, displayName });
    res.status(201).json({ id: user.id, username: user.username });
  } catch (e) {
    res.status(409).json({ error: e.message });
  }
});

// Login (session): Local Strategy ile doğrula → req.login → session yazılır
app.post("/auth/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user)
      return res.status(401).json({ error: info?.message || "Unauthorized" });
    // req.login: session’a user.id yazar (serializeUser tetiklenir)
    req.login(user, (err2) => {
      if (err2) return next(err2);
      return res.json({
        message: "Login başarılı (session)",
        user: { id: user.id, username: user.username },
      });
    });
  })(req, res, next);
});

// Logout (session): session sonlandır
app.post("/auth/logout", (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ error: "Çıkış yapılamadı" });
    // Session’ı da temizleyelim
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      return res.json({ message: "Logout başarılı" });
    });
  });
});

// /me: sadece giriş yapmış kullanıcı
app.get("/me", ensureSessionAuth, (req, res) => {
  // req.user deserializeUser ile doldurulmuş durumda
  res.json({ user: req.user });
});

app.listen(3000, () => {
  console.log(`Server running on http://localhost:${3000}`);
});
