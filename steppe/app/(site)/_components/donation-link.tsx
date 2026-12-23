/*
 * Steppe — Public donation link
 * Copyright (C) 2026 Steppe
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * This program is free software: you can redistribute it and/or modify it under
 * the terms of the GNU Affero General Public License as published by the Free
 * Software Foundation, either version 3 of the License, or (at your option) any
 * later version. See the LICENSE file for details.
 */
import { getTranslations } from "next-intl/server";

const DONATION_URL = "https://www.paypal.com/ncp/payment/MDTYQLEUCYWZJ";

/** Send supporters directly to PayPal without loading payment scripts on Steppe. */
export async function DonationLink({ className }: { className?: string }) {
  const t = await getTranslations("donation");
  return (
    <a href={DONATION_URL} className={className} rel="noreferrer">
      {t("action")}
    </a>
  );
}
