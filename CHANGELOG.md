# Changelog

## 3.0.0

### BREAKING

- Requires PWA 7.35.0 or newer (`@shopgate/engage >=7.35.0-beta.6` until 7.35.0 is released; then the
  range moves to `>=7.35.0`).
- The customer card no longer adds itself to the tab bar. It is a tab bar item that merchants add in
  the Theme Config of the admin ("Customer card" / "Kundenkarte"). After the update, the tab is
  missing until the merchant adds it there and publishes. The admin offers the item once the shop's
  app runs this version ([CURB-6408](https://jira.shopgate.guru/browse/CURB-6408)).
- Removed the configuration key `showTabBarEntry`. Merchants show or hide the tab in the admin.
- Removed the configuration key `iconSvgContent`. A custom icon is now configured in the admin.

### Added

- Merchants can put the customer card on a header button of the iOS theme. The action list of the
  header buttons in the Theme Config offers "Customer card" with the extension's icon (navigation
  action `@shopgate-project/customer-card/card-header`). The button hides on the customer card page.

### Changed

- The tab uses the merchant text `textMenuEntry` as before and opens the customer card, where the tab
  bar stays hidden.
- The tab, and the menu entries where the theme shows an icon for them, use the extension icon, so a
  replacement in the icon library applies to all of them.

### Development

- Updated the frontend setup: `@shopgate/engage`, `@shopgate/eslint-config` and
  `@shopgate/pwa-unit-test` as dev dependencies, React 17, a `lint` script, a Jest config and specs,
  and a `jsconfig.json` for the editor. `react-redux` is declared, since the card page imports it.
- `package-lock.json` is tracked.

## 2.0.0

### BREAKING

- Requires PWA 7.32.0 or newer (`@shopgate/engage >=7.32.0`).
- Removed the configuration keys `colorCardBackground`, `colorText`, `colorCode`, `colorCodeBackground`
  and `logoUrl`. Their values are no longer read. Set them again under the new `override*` keys if you
  still need them (see "Added").

### Added

- `cardStyle`: card design from the theme's primary color: `gradient` (default), `solid` or `tinted`.
- `showShine`: optional shine sweep over the card when it opens.
- `overrideColorCardBackground`, `overrideColorText`, `overrideColorCode`, `overrideColorCodeBackground`
  and `overrideLogoUrl`. They default to `null`, which means the theme value is used.

### Changed

- Logged-out customers are sent to the login and come back to the card after login. Before, an expired
  session (e.g. with Shopify headless login) could show an empty card.
- The card is centered and sized by its content. The page no longer scrolls unless the texts are long.
- Card colors follow the merchant's primary color and the light / dark color scheme.
- The logo is taken from the shop logo in the app config.
- The card slides in when the page opens (turned off with reduced motion).
- Customer values in the configured texts are HTML-escaped.

## 1.0.0

- Initial release: customer card with a QR code (customer e-mail) or a barcode (external customer number).
