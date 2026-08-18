const request =
  require("supertest");

const app =
  require("../src/app");

describe(
  "Auth API",
  () => {

    test(
      "health endpoint should work",
      async () => {

        const response =
          await request(app)
            .get("/api/health");

        expect(
          response.statusCode
        ).toBe(200);

        expect(
          response.body.status
        ).toBe("UP");

      }
    );

  }
);