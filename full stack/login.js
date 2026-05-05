const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(401).send("Invalid");

  const match = await bcrypt.compare(req.body.password, user.passwordHash);
  if (!match) return res.status(401).send("Invalid");

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user._id },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ accessToken, refreshToken });
};