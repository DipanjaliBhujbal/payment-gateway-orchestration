const model =
  require("../models/idempotency.model");

async function getByKey(
  userId,
  key
) {
  return model.findByKey(
    userId,
    key
  );
}

async function save(data) {
  return model.create(data);
}

module.exports = {
  getByKey,
  save
};