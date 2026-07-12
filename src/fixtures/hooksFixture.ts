import { test as hooksFixture } from "@playwright/test";

export const test = hooksFixture.extend<{}>({
  request: async ({ request }, use) => {
    test.info().annotations.push({
      type: "Start",
      description: new Date().toISOString().split("Z")[0],
    });

    await use(request);

    test.info().annotations.push({
      type: "End",
      description: new Date().toISOString().split("Z")[0],
    });
  },
});

export { expect } from '@playwright/test';