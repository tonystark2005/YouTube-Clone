# YouTube-Clone


https://tonystark2005.github.io/YouTube-Clone

## Requirements

Use Node.js 22 or newer.

## Checks

```bash
npm test -- --watchAll=false
npm run build
```

The Jest configuration maps React Router's DOM entry point explicitly because
Create React App's bundled Jest version does not resolve package subpath exports.

`react-scripts` is still at its latest published version (5.0.1). Its legacy
toolchain has transitive security advisories that cannot be resolved with
compatible dependency updates; replacing Create React App is a separate migration.
Do not use `npm audit fix --force`, which proposes an unusable `react-scripts`
version.

## Playwright

End-to-end tests are set up with Playwright.

Install dependencies and browser binaries:

```bash
npm install
npx playwright install
```

Run the test suite:

```bash
npm run test:e2e
```




![](images/React%20App_%20YouTube%20Clone%20-%20Google%20Chrome%205_21_2020%2010_01_36%20PM.png)
![](images/ReactApp_YouTube_Clone.gif)

 
 
