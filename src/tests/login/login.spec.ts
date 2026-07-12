import { expect } from "@playwright/test";
import { test } from "../../fixtures/merge";
import { API_MESSAGES } from "../../constants/messages";
import { validateJsonSchema } from "../../utils/schemaValidator";

test.describe("Login Feature", () => {

  test("The login was successful", async ({ request }) => {
    const response = await request.get(
      "user/login", {
        params: {
          "username": "tp-user",
          "password": "tp1234567"
        },
        headers: {
          Accept: 'application/json',
          Authorization: `api_key ${process.env.API_KEY}`,
        }
      }
    );
    const responseObject = await response.json()

    expect(response.status()).toEqual(200);
    expect(responseObject.code).toEqual(200);
    expect(responseObject.type).toEqual('unknown');
    expect(responseObject.message).toContain(API_MESSAGES[0]);

    expect(validateJsonSchema('login_schema', 'login', responseObject)).toBeTruthy();
    
  });

});