const request =
  require("supertest");

const app =
  require("../src/app");

describe(
  "Payment API",
  () => {

    test(
      "payment requires authentication",
      async () => {

        const response =
          await request(app)
            .post("/api/payments")
            .send({
              amount: 500,
              currency: "INR",
              customerId:
                "CUSTOMER001"
            });

        expect(
          response.statusCode
        ).toBe(401);

      }
    );

  }
);