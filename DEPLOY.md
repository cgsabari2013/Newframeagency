# Deploy to Vercel (project: newframeagency)

The Vercel project **newframeagency** is already created in the "Sabari" team,
with NEXT_PUBLIC_SITE_URL set to https://newframeagency.vercel.app.

From this folder, in a terminal (needs Node.js 18+):

    npm install
    npx vercel login
    npx vercel link --yes --project newframeagency
    npx vercel --prod

The last command prints the live URL (https://newframeagency.vercel.app).

Alternative (auto-deploy on every change): push this folder to a GitHub repo,
then in Vercel → newframeagency → Settings → Git, connect that repo.
