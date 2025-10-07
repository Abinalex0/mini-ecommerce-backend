const userService = require("../services/userService");

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await userService.registerUser({ username, email, password });

    res.json({ message: "User registered successfully", userId: user._id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userService.loginUser({ email, password });

    req.session.userId = user._id;
    req.session.username = user.username;
    req.session.role = user.role;

    res.json({
      message: "Login successful",
      session: {
        userId: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

