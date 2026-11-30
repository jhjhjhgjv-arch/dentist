import { expect, test } from "vitest";
import { clinic } from "./clinic";

test("the clinic defaults to Arabic", () => {
  expect(clinic.defaultLocale).toBe("ar");
});
