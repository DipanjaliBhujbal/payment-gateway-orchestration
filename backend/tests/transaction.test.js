const request =
  require("supertest");

const app =
  require("../src/app");

describe(
  "Transaction API",
  () => {

    test(
      "transaction requires authentication",
      async () => {

        const response =
          await request(app)
            .get(
              "/api/transactions"
            );

        expect(
          response.statusCode
        ).toBe(401);

      }
    );

  }
);