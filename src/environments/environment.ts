/* =====================================================================
   FILE: src/environments/environment.ts
   WHY:  One place for settings that change between "now" (fake data)
         and "later" (the Laravel backend).

   LAB 9B: The students page now uses the Laravel API.
   LAB 9C: The login uses Laravel too, so the two switches are separate:
           staff (and later the gallery) still read JSON files.

   HOW THE SWITCHES WORK
   - useMockApi:  true  -> staff reads JSON files from /public/mock-api
                  false -> services call the real Laravel API at apiUrl
   - useMockAuth: true  -> login, /me and logout use the Express mock
                  false -> they use Laravel Sanctum (cookies + CSRF)
   ===================================================================== */
export const environment = {
  useMockApi: true, // staff (and later the gallery) still read JSON files
  useMockAuth: false, // LAB 9C: login, /me and logout go to Laravel
  apiUrl: '/api', // relative: the dev server proxy forwards /api to Laravel
};
