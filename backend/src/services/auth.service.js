const bcrypt =
  require("bcryptjs");

const userModel =
  require("../models/user.model");

const {
  signToken
} = require("../utils/jwt");

async function register({
  name,
  email,
  password
}) {
  const existing =
    await userModel.findByEmail(
      email
    );

  if (existing) {
    const error =
      new Error(
        "Email is already registered."
      );

    error.statusCode = 409;

    throw error;
  }

  const passwordHash =
    await bcrypt.hash(
      password,
      12
    );

  const user =
    await userModel.createUser({
      name,
      email,
      passwordHash
    });

  const token =
    signToken({
      id: user.id,
      name: user.name,
      email: user.email
    });

  return {
    user,
    token
  };
}

async function login({
  email,
  password
}) {
  const user =
    await userModel.findByEmail(
      email
    );

  if (!user) {
    const error =
      new Error(
        "Invalid email or password."
      );

    error.statusCode = 401;

    throw error;
  }

  const passwordMatch =
    await bcrypt.compare(
      password,
      user.password_hash
    );

  if (!passwordMatch) {
    const error =
      new Error(
        "Invalid email or password."
      );

    error.statusCode = 401;

    throw error;
  }

  const token =
    signToken({
      id: user.id,
      name: user.name,
      email: user.email
    });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    },
    token
  };
}

module.exports = {
  register,
  login
};