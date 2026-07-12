import { expect } from "@playwright/test";
import { test } from "../../fixtures/merge";
import { validateJsonSchema } from "../../utils/schemaValidator";

test.describe("Pet Feature", () => {

  test("Get all available pets successful", async ({ request }) => {
    const response = await request.get(
      "pet/findByStatus", {
        params: {
          "status": "available",
        },
      }
    );
    const responseObject = await response.json()

    expect(response.status()).toEqual(200);
    expect(responseObject.length).toBeGreaterThan(1)
    expect(responseObject[0].status).toEqual('available')

    expect(validateJsonSchema('get_pets_schema', 'pet', responseObject)).toBeTruthy();

  });

});
