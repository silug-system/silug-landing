# Privacy page

Updated December 15, 2026. Routes: `/privacy` (French), `/en/privacy` (English), `/es/privacy` (Spanish). The footer links to the current language. All three routes render the full policy without JavaScript or authentication and include `#delete-data` as a direct link to deletion instructions.

## Confirmed owner details

- Privacy/deletion contact: `info@silugsystem.com`.
- Verified deletion requests: completed within 14 days after verification, with confirmation by email.
- Public identity: Silug System; app name from `silug-system/app.json`: Silug System; product: SILUG XP.

## Implementation evidence

The content was checked against the local mobile and backend projects, without accessing a live database or operational secrets:

| Topic | Source | Policy consequence |
| --- | --- | --- |
| No sign-in account; installation registration | Mobile `src/modules/api/ModuleClient.ts`; backend `prisma/schema.prisma` | Describe tokens and module associations, without inventing a user account or account-deletion screen. |
| Module GPS and telemetry | Mobile `src/modules/ModulesMapView.tsx`, `src/modules/ModuleDetailScreen.tsx`, `src/shared/websocket/domain/ModuleUpdateMapper.ts` | Disclose equipment location and status, distinct from phone GPS. |
| Bluetooth and older Android location permission | Mobile `src/modules/bluetooth/domain/BluetoothPermissionManager.ts` | Explain nearby devices and location permission for discovery on Android 11 and earlier. |
| QR camera | Mobile `src/modules/qrCode/QRScannerScreen.tsx` | Camera processes module QR codes for pairing; no image upload/video recording flow. |
| Push delivery | Mobile `src/shared/notifications/domain/Notification.ts`; backend `src/notification/services/notification.service.ts` | Disclose Expo, Google/Apple push services, notification tokens and payloads. |
| Local data | Mobile `src/modules/hooks/use-module-storage.ts`, `src/shared/preferences/model.ts`, `src/shared/notifications/history.ts` | Explain local preferences, modules and history capped at 100 alerts. |
| Registration removal | Backend `src/module/infra/module-prisma-repository.service.ts` | Module removal deletes that registration, not the device record or all service logs. |
| Maps | Mobile `src/modules/ModulesMapView.tsx` | Disclose MapTiler network/map-area requests. |
| Diagnostics | Backend `src/sentry.interceptor.ts` | Disclose Sentry when configured, including failed request bodies and identifiers. |
| Hosting/messaging | Backend `README.md` | Disclose cloud infrastructure including AWS; do not claim all data remains in Canada. |
| Production transport | Mobile `app.config.ts` | Describe HTTPS production backend connections, without claiming end-to-end encryption. |
| Website | Landing `app/pages/reservation.vue`, `app/pages/videos.vue`, `app/composables/useTheme.ts` | Explain in-memory reservation summary, theme storage and click-to-load YouTube. |

No advertising or mobile analytics integration was found in the inspected application dependencies and source. Recheck policy statements if SDKs or business practices change. Deployed provider settings, log/backup schedules and international processing locations were not inspected. The policy uses purpose-based retention, with specific exceptions and periods to be explained in the deletion response; do not claim a fixed backup expiry without confirming it.

## Before using the URLs in Google Play

1. Deploy this build to the intended public host. Check all three privacy routes load over HTTPS without login, geographic restrictions or PDF downloads.
2. Ensure the monitored mailbox can verify ownership, delete relevant server/provider records and meet the confirmed 14-day commitment. The page opens an email draft; it does not implement automatic deletion or send a request on the visitor’s behalf.
3. Add the published policy link inside the mobile app. This task changes the landing repository only; the mobile app still needs that integration. If account creation is added, provide an in-app deletion path as well.
4. Complete Google Play’s Data safety form against the shipped app and deployed services, including module location, identifiers, diagnostics and SDK processing. This page does not submit or replace that form.

Google requires the policy to identify the app/developer, explain data practices and provide a privacy contact and retention/deletion policy, at a public accessible URL. See [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en). For apps with account creation, Google also requires in-app and external deletion paths; an email pathway with prominently linked instructions can serve the external resource. See [Google Play deletion requirements](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en).

[Documentation index](../docs/README.md)
