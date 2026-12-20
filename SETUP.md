# Home Hub v1.0.1 setup

1. Firebase console > Add project (name it Home Hub). Turn Google Analytics off.
2. Project settings > Your apps > Web (</>) > register the app > copy the config values into firebase-config.js.
3. Build > Authentication > Get started > Sign-in method > Email/Password > Enable.
4. Authentication > Users > Add user, twice. Use the real emails (lowercase) and a strong password each. Type the passwords yourselves. Do not use birthdays.
5. Build > Firestore Database > Create database > Production mode. Pick a nearby region (for example asia-southeast1). The region cannot be changed later.
6. Firestore > Rules > paste firestore.rules, change the two emails, then Publish. Test in the Rules Playground.
7. Put the same two emails in firebase-config.js (PEOPLE).
8. GitHub: create a repository, upload every file in the folder root (including the 3 PNG icons), but NOT firestore.rules, SETUP.md or make_icons.py. Then Settings > Pages > Deploy from branch > main > / (root).
9. iPhone (both of you): open https://YOUR-NAME.github.io/REPO-NAME/ in Safari > Share > Add to Home Screen. Open the app from the new icon and sign in there, not in Safari.
10. Checks: sign in as Hils and add a Personal grocery item. Sign in as Mirs and confirm she cannot see it. Add a Household item and confirm both see it.
11. Updating later: change the files on GitHub and raise VERSION in sw.js (hh-v1 to hh-v2). Close and reopen the app twice.
