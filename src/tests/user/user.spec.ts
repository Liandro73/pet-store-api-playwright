import { expect } from "@playwright/test";
import { test } from "../../fixtures/merge";
import { validateJsonSchema } from "../../utils/schemaValidator";
import { API_ERROR_MESSAGES } from "../../constants/errorHandlingMessages";

test.describe("User Feature", () => {

  test("Creating user successful", async ({ request }) => {
    const response = await request.post(
      "user", {
        data: {
            "username": "new-tp-user",
            "firstName": "testing",
            "lastName": "performer",
            "email": "tp@tp.com",
            "password": "tp1234567",
            "phone": "909909000",
            "userStatus": 0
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

    expect(validateJsonSchema('create_user_schema', 'user', responseObject)).toBeTruthy();

  });


  test("Get an user by name successful", async ({ request }) => {

    await request.post(
      "user", {
        data: {
            "username": "tp-user",
            "firstName": "testing",
            "lastName": "performer",
            "email": "tp@tp.com",
            "password": "tp1234567",
            "phone": "909909000",
            "userStatus": 0
        },
        headers: {
          Accept: 'application/json',
          Authorization: `api_key ${process.env.API_KEY}`,
        }
      }
    );

    const response = await request.get(
      "user/tp-user",
    );
    const responseObject = await response.json()

    expect(response.status()).toEqual(200);
    expect(responseObject.username).toEqual('tp-user');
    expect(responseObject.firstName).toEqual('testing');
    expect(responseObject.lastName).toEqual('performer');
    expect(responseObject.email).toEqual('tp@tp.com');
    expect(responseObject.password).toEqual('tp1234567');
    expect(responseObject.phone).toEqual('909909000');
    expect(responseObject.userStatus).toEqual(0);

    expect(validateJsonSchema('get_user_schema', 'user', responseObject)).toBeTruthy();

  });

  test("Get an invalid user", async ({ request }) => {
    const response = await request.get(
      "user/tp-user-invalid",
    );
    const responseObject = await response.json()

    expect(response.status()).toEqual(404);
    expect(responseObject.code).toEqual(1);
    expect(responseObject.type).toEqual('error');
    expect(responseObject.message).toEqual(API_ERROR_MESSAGES[0]);

    expect(validateJsonSchema('get_invalid_user_schema', 'user', responseObject)).toBeTruthy();

  });

});