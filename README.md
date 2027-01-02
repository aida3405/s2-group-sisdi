# s2-group-sisdi · Section 1 · Group SSDI

Live: https://s2-group-sisdi.web.app

## Members

| Matric  | Role         | Shop          | Feature                    | Branch                                | Folder                       |
| ------- | ------------ | ------------- | -------------------------- | ------------------------------------- | ---------------------------- |
| 2419134 | Setup Leader | Makan Pagi    | Opening Hours and sold out | shop-2419134, feature-opening-soldout | src/features/opening-soldout |
| 2419452 | Member       | Campus Bites  | Queue Estimator            | shop-2419452, feature-queue-estimator | src/features/queue-estimator |
| 2414362 | Member       | Ruang Café    | Allergen and Halal Info    | shop-2414362, feature-allergen-halal  | src/features/allergen-halal  |
| 2418900 | Member       | Sobby JK Cafe | Rating and Review          | shop-2418900, feature-rating-review   | src/features/rating-review   |
| 2416264 | Member       | Cake Izzmn    | Favourites                 | shop-2416264, feature-favourites      | src/features/favourites      |

## Features

| Feature                    | Problem it solves (who it helps)                                                                                                                                                                                                       | Screen / route                                                                                                 | Firestore data                                                                                                                                                                  | Offline strategy                                                                                                               |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Opening Hours and sold out | prevents students from ordering from a closed stall or a sold out menu item and lets vendors update hours or availability in one place without conflicting flags. it helps students browsing/ordering and vendors managing their stall | Vendor Dashboard (/dashboard), Home/Vendors list (/), Vendor Detail/Vendor Page(/vendor/:id)                   | vendors/{vendorId} (openHours : string e.g.: "8:00 am - 12:00 pm" or "Closed today", isOpen:boolean) and vendors/{vendorId}/menu/{itemId} (available:boolean, soldOut: boolean) | tbd                                                                                                                            |
| Allergen and Halal Info    | Helps student with food allergies and dietary restrictions. Next, helps muslim consumers to check the halal status of the food before ordering                                                                                         | Vendor Dashboard - /MenuManager.jsx (Menu Manager to manage the allergen and halal status ) and Vendor page - /pages/VendorPages.jsx  ( to show the allergen and halal badge ) | vendors//menu/ (allergens: string[], halal: boolean or null)                                                                                                                                            | tbd                                                                                                                            |
| Favourites                 | lets signed-in students bookmark their go-to items across stalls, arrange them in priority order, and quick-add them into the cart without searching every time                                                                        | Favourites page (favourites, FavouritesPage.jsx) and vendor menu cards (MenuItemCard.jsx)                      | users/{uid}/favourites/{itemId} (position: number, item metadata/snapshot, private per user via firestore.rules)                                                                | Firestore real-time onSnapshot listener with local SDK persistence + localStorage cart (campuseats-cart) for quick reorders    |
| Queue Estimator            | Helps students estimate waiting time before placing an order. It reduces uncertainty during busy periods and helps students choose shops with shorter queues.                                                                          | Vendor Page (/vendor/:id)                                                                                      | vendors/{vendorId} (prepMinutes, activeOrderCount) | Saves the last calculated waiting time in localStorage for each vendor. When offline, displays the saved estimate with an offline indicator. |
| Ratings and Review         | This feature can be considered as a platform for vendors to get feedback from students regarding their owns service and also help students to orders foods or drinks that are certified by other students who rated it before.         | MyOrders(OrdersPage.jsx) to rate the order. Dashboard page and Vendor page to show the reviews.                | review collections: reviews/{orderId} (orderId, vendorId, userId, studentName, rating, review, timestamp)                                                                       | Firestore real-time onSnapshot listener with local SDK persistence so existing shop ratings and reviews remain visible offline |

## Run it

1. git clone <repo URL> && cd s2-group-sisdi
2. npm install
3. Create .env.local with the VITE*FIREBASE*\* keys (from the group chat, never on GitHub)
4. npm run dev

## Test accounts (for the demo; passwords shared privately)

| Role | Email |
| ---- | ----- |

## Tech

React 19 + Vite · React Router · Context API · Firebase Auth, Firestore, Hosting · vite-plugin-pwa (Workbox)

## Releases

-
-

## AI use

See AI_USAGE.md (each member logs their own entries under their matric).

<!-- Rules: every member's matric must be in the Members table (the status check reads it).
     Matric numbers and test emails only: no names, phone numbers, real emails or passwords. -->

## Offline behaviour (v1.1)

| What                               | Handled by                               | Strategy / behaviour                                                | Owner      |
| ---------------------------------- | ---------------------------------------- | ------------------------------------------------------------------- | ---------- |
| App shell (HTML, JS, CSS, icons)   | Precache                                 | Precache                                                            | Setup lead |
| Page URLs (/shop/:id, /orders)     | navigateFallback                         | index.html                                                          | Setup lead |
| /\_\_/auth/ (Google sign-in)       | Denylist                                 | Network only                                                        | Setup lead |
| Menu photos                        | menu-images                              | CacheFirst                                                          | Setup lead |
| Firestore data                     | Firestore cache                          | Cached reads, queued writes                                         | Setup lead |
| Opening hours & sold out labels    | hours-meta                               | StaleWithRevalidate                                                 | 2419134    |
| Opening hours & sold out menu data | Firestore cache                          | Cached reads, queued writes                                         | 2419134    |
| Allergen options                   | allergen-halal-data                      | StaleWhileRevalidate                                                | 2414362    |
| Allergen & Halal menu data         | Firestore cache                          | Cached reads, queued writes                                         | 2414362    |
| Favourites tips/labels             | favourites-data                          | StaleWhileRevalidate                                                | 2416264    |
| Favourites screen                  | Firestore cache                          | Saved copy, reorder/remove queued                                   | 2416264    |
| Queue Estimator                    | localStorage (queue-estimate-{vendorId}) | Last saved waiting time displayed offline with an offline indicator | 2419452    |
