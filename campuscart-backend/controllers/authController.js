const asyncHandler = require("express-async-handler");
const {
  registerService,
  loginService,
} = require("../services/authService");

exports.registerUser = asyncHandler(async (req, res) => {
  const result = await registerService(req.body);
  res.status(201).json(result);
});

exports.loginUser = asyncHandler(async (req, res) => {
  const result = await loginService(req.body);
  res.json(result);
});
