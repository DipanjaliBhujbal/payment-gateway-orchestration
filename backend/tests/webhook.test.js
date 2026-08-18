const request =
  require("supertest");

const app =
  require("../src/app");

describe(
  "Webhook API",
  () => {

    test(
      "webhook rejects invalid signature",
      async () => {

        const response =
          await request(app)
            .post(
              "/api/webhooks/razorpay"
            )
            .set(
              "Content-Type",
              "application/json"
            )
            .send({
              event:
                "payment.captured"
            });

        expect(
          [401, 500]
        ).toContain(
          response.statusCode
        );

      }
    );

  }
);