import { spawnSync } from 'child_process';

interface Test {
  name: string;
  full: string;
  prod?: string;
  smoke?: string;
  smokeProd?: string;
}

const tests: Test[] = [
  // === Wizowe ===
  { name: 'ee', full: 'npx playwright test tests/evisaExpressTST', prod: 'npx playwright test tests/evisaExpressTST', smoke: 'npx playwright test tests/evisaExpressTST --grep "@smoke"', smokeProd: 'cross-env TEST_TYPE=smoke npx playwright test tests/evisaExpressTST' },
  { name: 'vietnam', full: 'npx playwright test tests/eVisaVietnamTST', prod: 'npx playwright test tests/eVisaVietnamTST', smoke: 'npx playwright test tests/eVisaVietnamTST --grep "@smoke"', smokeProd: 'npx playwright test tests/eVisaVietnamTST --grep "@smoke"' },
  { name: 'oman', full: 'npx playwright test tests/omanEvisaTST', prod: 'npx playwright test tests/omanEvisaTST', smoke: 'npx playwright test tests/omanEvisaTST --grep "Oman FT"', smokeProd: 'npx playwright test tests/omanEvisaTST --grep "Oman FT"' },
  { name: 'saudi', full: 'npx playwright test tests/visaSaudiArabiaTST', prod: 'npx playwright test tests/visaSaudiArabiaTST', smoke: 'npx playwright test tests/visaSaudiArabiaTST --grep "Saudi FT"', smokeProd: 'npx playwright test tests/visaSaudiArabiaTST --grep "Saudi FT"' },
  { name: 'egypt', full: 'npx playwright test tests/visaForEgyptTST', prod: 'npx playwright test tests/visaForEgyptTST', smoke: 'npx playwright test tests/visaForEgyptTST --grep "Egypt GCC"', smokeProd: 'npx playwright test tests/visaForEgyptTST --grep "Egypt GCC"' },
  {name:'passporta',full: 'npx playwright test tests/passportaTST', smoke: 'npx playwright test tests/passportaTST', smokeProd: 'npx playwright test tests/passportaTST'},

  { name: 'australia', full: 'npx playwright test tests/etaAustraliaOnlineTST', prod: 'npx playwright test tests/etaAustraliaOnlineTST' },
  { name: 'bahrain', full: 'npx playwright test tests/eVisaBahrainTST', prod: 'npx playwright test tests/eVisaBahrainTST' },
  { name: 'cambodia', full: 'npx playwright test tests/goCambodiaOnlineTST', prod: 'npx playwright test tests/goCambodiaOnlineTST' },
  { name: 'canada', full: 'npx playwright test tests/etaCanadaOnlineTST', prod: 'npx playwright test tests/etaCanadaOnlineTST' },
  { name: 'ethiopia', full: 'npx playwright test tests/goEthiopiaTST', prod: 'npx playwright test tests/goEthiopiaTST' },
  { name: 'india', full: 'npx playwright test tests/visaToIndiaTST', prod: 'npx playwright test tests/visaToIndiaTST' },
  { name: 'kenya', full: 'npx playwright test tests/eVisaKenyaTST', prod: 'npx playwright test tests/eVisaKenyaTST' },
  { name: 'myanmar', full: 'npx playwright test tests/goMyanmarTST', prod: 'npx playwright test tests/goMyanmarTST' },
  { name: 'srilanka', full: 'npx playwright test tests/visaSriLankaTST', prod: 'npx playwright test tests/visaSriLankaTST' },
  { name: 'tanzania', full: 'npx playwright test tests/tanzaniaVisaTST', prod: 'npx playwright test tests/tanzaniaVisaTST' },
  { name: 'turkey', full: 'npx playwright test tests/visaForTurkeyTST', prod: 'npx playwright test tests/visaForTurkeyTST' },

  // === Winietowe ===
  { name: 'vignette:austria', full: 'npx playwright test tests/vignetteAustriaTST', prod: 'npx playwright test tests/vignetteAustriaTST' },
  { name: 'vignette:czech', full: 'npx playwright test tests/vignetteCzechTST', prod: 'npx playwright test tests/vignetteCzechTST' },
  { name: 'vignette:switzerland', full: 'npx playwright test tests/vignetteSwitzerlandTST', prod: 'npx playwright test tests/vignetteSwitzerlandTST' },
  { name: 'vignette:slovenia', full: 'npx playwright test tests/vignetteSloveniaTST', prod: 'npx playwright test tests/vignetteSloveniaTST' },
  { name: 'vignette:slovakia', full: 'npx playwright test tests/vignetteSlovakiaTST', prod: 'npx playwright test tests/vignetteSlovakiaTST' },
  { name: 'vignette:bulgaria', full: 'npx playwright test tests/vignetteBulgariaTST', prod: 'npx playwright test tests/vignetteBulgariaTST' },
  { name: 'vignette:hungary', full: 'npx playwright test tests/vignetteHungaryTST', prod: 'npx playwright test tests/vignetteHungaryTST' },
  { name: 'vignette:romania', full: 'npx playwright test tests/vignetteRomaniaTST', prod: 'npx playwright test tests/vignetteRomaniaTST' },
];

interface Result {
  name: string;
  status: number;
  env: string;
}

const results: Result[] = [];

function runAll() {
  console.log(`\n==============================`);
  console.log(` Running all visa & vignette tests (prod first) `);
  console.log(`==============================\n`);

  for (const test of tests) {
    let cmd: string;
    let env: string;

    // 🔹 PRIORYTET: smokeProd > prod > smoke > tst
    if (test.smokeProd) {
      cmd = `cross-env ENV=prod ${test.smokeProd}`;
      env = 'prod-smoke';
    } else if (test.prod) {
      cmd = `cross-env ENV=prod ${test.prod}`;
      env = 'prod';
    } else if (test.smoke) {
      cmd = `cross-env ENV=tst ${test.smoke}`;
      env = 'tst-smoke';
    } else {
      cmd = `cross-env ENV=tst ${test.full}`;
      env = 'tst';
    }

    cmd += ' --reporter=allure-playwright';

    console.log(`\n➡️ Running [${env}] ${test.name}`);
    const result = spawnSync(cmd, { stdio: 'inherit', shell: true });
    const status = result.status ?? 1;
    results.push({ name: test.name, status, env });

    if (status !== 0) {
      console.warn(`⚠️ ${test.name} failed (${env})`);
    }
  }

  console.log(`\n==============================`);
  console.log('📊 Test summary:');
  results.forEach(r => {
    console.log(`${r.name} [${r.env}]: ${r.status === 0 ? '✅ passed' : '❌ failed'}`);
  });
  console.log(`==============================\n`);
}

runAll();
