# Aurelle template

    npm install
    npm run dev      # watch Tailwind while developing
    npm run build    # minified assets/css/output.css for deploy

- `assets/js/preline.js` is committed (copied from `node_modules/preline/dist/preline.js`), so deploys do not need node_modules.
- After upgrading Preline, copy that file again.
- Swiper loads from the jsDelivr CDN.
