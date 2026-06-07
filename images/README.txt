IMAGES FOLDER
=============

Place your photos here before deploying.

REQUIRED:
---------
hero.jpg
  The main full-screen background image on the landing page.
  Recommended: a wide, dramatic NZ landscape (mountains, tussock, forest, coastline).
  Minimum size: 1920 x 1080px. A wider crop (2400x1400) works best.
  If this file is missing, a deep green gradient is shown instead (it looks intentional).

OPTIONAL — Place photos:
------------------------
You can add photos to an "images/places/" subfolder to show on the place cards.
To wire them up, edit js/main.js and add an "img" property to any entry in PLACES:

  { name: "Cathedral Cove", region: "Coromandel", img: "places/cathedral-cove.jpg" }

Then update the buildPlacesGrid() function to render the img tag when present.
Recommended size per card: 440 x 230px minimum.

BEFORE YOU DEPLOY:
------------------
All images should be owned by you or used under a suitable open licence.
Consider running images through a compressor (e.g. squoosh.app) to keep
page load times fast — hero.jpg should ideally be under 400KB.
