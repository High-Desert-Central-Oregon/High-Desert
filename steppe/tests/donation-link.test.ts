/*
 * Steppe — Public donation link tests
 * Copyright (C) 2026 Steppe
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * This program is free software: you can redistribute it and/or modify it under
 * the terms of the GNU Affero General Public License as published by the Free
 * Software Foundation, either version 3 of the License, or (at your option) any
 * later version. See the LICENSE file for details.
 */
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { DonationLink } from "@/app/(site)/_components/donation-link";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

const { getTranslations } = vi.hoisted(() => ({
  getTranslations: vi.fn(),
}));
vi.mock("next-intl/server", () => ({ getTranslations }));

describe("public donation link", () => {
  it.each([en, es])("links straight to PayPal in the active locale", async (messages) => {
    getTranslations.mockResolvedValue(
      (key: "action") => messages.donation[key],
    );
    const markup = renderToStaticMarkup(await DonationLink({ className: "btn-link" }));
    expect(getTranslations).toHaveBeenCalledWith("donation");
    expect(markup).toContain('href="https://www.paypal.com/ncp/payment/MDTYQLEUCYWZJ"');
    expect(markup).toContain('rel="noreferrer"');
    expect(markup).toContain('class="btn-link"');
    expect(markup).toContain(messages.donation.action);
    expect(markup).not.toContain("<script");
  });

  it.each([
    "app/(site)/page.tsx",
    "app/(site)/_components/site-footer.tsx",
    "app/(site)/partners/page.tsx",
  ])("includes the shared donation link on %s", (path) => {
    expect(readFileSync(path, "utf8")).toContain("<DonationLink");
  });
});
