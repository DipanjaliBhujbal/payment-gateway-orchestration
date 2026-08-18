function validateRegister(body) {
  const errors = [];

  const name =
    String(body.name || "").trim();

  const email =
    String(body.email || "")
      .trim()
      .toLowerCase();

  const password =
    String(body.password || "");

  if (
    name.length < 2 ||
    name.length > 100
  ) {
    errors.push(
      "Name must be between 2 and 100 characters."
    );
  }

  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email
    )
  ) {
    errors.push(
      "Valid email is required."
    );
  }

  if (
    password.length < 6 ||
    password.length > 100
  ) {
    errors.push(
      "Password must be between 6 and 100 characters."
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    value: {
      name,
      email,
      password
    }
  };
}

function validateLogin(body) {
  const errors = [];

  const email =
    String(body.email || "")
      .trim()
      .toLowerCase();

  const password =
    String(body.password || "");

  if (!email) {
    errors.push(
      "Email is required."
    );
  }

  if (!password) {
    errors.push(
      "Password is required."
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    value: {
      email,
      password
    }
  };
}

module.exports = {
  validateRegister,
  validateLogin
};