BSA Media Fund Static Site (GitHub Pages Ready)
================================================

Structure:
- index.html        -> Public site with Overview, Strategy, Studio, Team, NDA, Investor Access.
- prospectus.html   -> Prospectus page (linked only after correct access code).
- style.css         -> Site styling.
- script.js         -> Access code logic and footer year.
- assets/logo.png   -> Placeholder logo (replace with your final logo if desired).
- docs/BSA_Media_Fund_NDA_fillable.pdf   -> Placeholder NDA file (replace with your actual fillable NDA PDF).
- docs/BSA_Media_Fund_Prospectus.pdf     -> Placeholder prospectus file (replace with your actual prospectus PDF).

Change the access code:
- Open script.js
- Find: var correctCode = "761953";
- Replace "761953" with any code you want, then save and redeploy.

GitHub Pages quick steps (once you have a GitHub account):
1. Create a new repository, e.g. bsamediafund-site.
2. Upload all files in this ZIP to the repo root (index.html should be at the top level).
3. In the repo, go to Settings -> Pages.
4. Under "Source", choose "Deploy from a branch".
5. Select the main branch and / (root) folder, then Save.
6. After a moment, GitHub will give you a site URL like:
   https://YOUR-USERNAME.github.io/bsamediafund-site/

Replace placeholder PDFs:
- Overwrite docs/BSA_Media_Fund_NDA_fillable.pdf with your real fillable NDA.
- Overwrite docs/BSA_Media_Fund_Prospectus.pdf with your real prospectus PDF.
File names must stay exactly the same or you need to update the links in index.html and prospectus.html.
