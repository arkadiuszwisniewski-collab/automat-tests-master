import type { PlaywrightTestConfig } from '@playwright/test';
import { devices } from '@playwright/test';
import * as dotnev from 'dotenv';
import * as path from 'path';
import {
    languages,
    etaLanguages,
    basicLanguages,
    kenyaLanguages,
    cambodiaLanguages,
    ethiopiaLanguages,
    indiaLanguages
} from './data/lang';


const ENV = process.env.ENV || 'tst'; // domyslnie brany testowy .env
dotnev.config({ path: path.resolve(__dirname, `.env.${ENV}`) }); //wybieranie enva do zaczytania
const LANG = process.env.LANG || '';
const urlLang =
    LANG === 'all'
        ? 'all'
        : /^[a-z]{2}$/i.test(LANG)
            ? LANG
            : 'en';


const config: PlaywrightTestConfig = {
  testDir: './tests',
  timeout: 60 * 1000, // ustawienie timeouta gdy nie potrafi wyszukać elementu poprzez await ...
  expect: {
    timeout: 30 * 1000, // ustawienie timeout dla sprawdzania walidacji expect()....
  },
  fullyParallel: true, // możliwość uruchamiania kilku testów jednocześnie
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : undefined, // tutaj deklarujemy ilość powtórzeń testu który się nie powiódł. || pierwsza wartość dotyczny jenkinsa, a druga wartość naszego komputera.
  workers: process.env.CI ? 1 : 1, // tutaj deklarujemy ilość przeglądarek możliwych do włączenia na raz. || pierwsza wartość dotyczny jenkinsa, a druga wartość naszego komputera.
  reporter: [
  ['html'], // generowanie raportu HTML (standard od PLAYWRIGHTA)
  ['allure-playwright'] // generowanie raportu ALLURE dla naszego allureopsa
  ],
  use: {
    actionTimeout: 0,
    trace: 'on-first-retry', // na pierwszym powtorzeniu
    video: 'retain-on-failure' // przy każdym failu
  },

  /* Configure projects for major browsers */
  projects: [
    ...(LANG === 'all'
            ? languages.map(lang => ({
              name: `eVisaVietnam-${lang}`,
              testDir: './tests/eVisaVietnamTST',
              use: {
                ...devices['Desktop Chrome'],
                baseURL: `${process.env.VIETNAM}${lang}/`,
                launchOptions: {
                  args: ['--ignore-certificate-errors'],
                  headless: true
                }
              }
            }))
            : [
              {
                name: 'eVisaVietnam',
                testDir: './tests/eVisaVietnamTST',
                use: {
                  ...devices['Desktop Chrome'],
                  baseURL: `${process.env.VIETNAM}${urlLang}/`,
                  launchOptions: {
                    args: ['--ignore-certificate-errors'],
                    headless: true
                  }
                }
              }
            ]
    ),
    ...(LANG === 'all'
            ? kenyaLanguages.map(lang => ({
              name: `eVisaKenya-${lang}`,
              testDir: './tests/eVisaKenyaTST',
              use: {
                ...devices['Desktop Chrome'],
                baseURL: `${process.env.KENYA}${lang}/`,
                launchOptions: {
                  args: ['--ignore-certificate-errors'],
                  headless: true
                }
              }
            }))
            : [
              {
                name: 'eVisaKenya',
                testDir: './tests/eVisaKenyaTST',
                use: {
                  ...devices['Desktop Chrome'],
                  baseURL: `${process.env.KENYA}${urlLang}/`,
                  launchOptions: {
                    args: ['--ignore-certificate-errors'],
                    headless: true
                  }
                }
              }
            ]
    ),
    ...(LANG === 'all'
            ? etaLanguages.map(lang => ({
              name: `etaAustralia-${lang}`,
              testDir: './tests/etaAustraliaOnlineTST',
              use: {
                ...devices['Desktop Chrome'],
                baseURL: `${process.env.AUSTRALIA}${lang}/`,
                launchOptions: {
                  args: ['--ignore-certificate-errors'],
                  headless: true
                }
              }
            }))
            : [
              {
                name: 'etaAustralia',
                testDir: './tests/etaAustraliaOnlineTST',
                use: {
                  ...devices['Desktop Chrome'],
                  baseURL: `${process.env.AUSTRALIA}${urlLang}/`,
                  launchOptions: {
                    args: ['--ignore-certificate-errors'],
                    headless: true
                  }
                }
              }
            ]
    ),
    ...(LANG === 'all'
            ? etaLanguages.map(lang => ({
              name: `etaCanada-${lang}`,
              testDir: './tests/etaCanadaOnlineTST',
              use: {
                ...devices['Desktop Chrome'],
                baseURL: `${process.env.CANADA}${lang}/`,
                launchOptions: {
                  args: ['--ignore-certificate-errors'],
                  headless: true
                }
              }
            }))
            : [
              {
                name: 'etaCanada',
                testDir: './tests/etaCanadaOnlineTST',
                use: {
                  ...devices['Desktop Chrome'],
                  baseURL: `${process.env.CANADA}${urlLang}/`,
                  launchOptions: {
                    args: ['--ignore-certificate-errors'],
                    headless: true
                  }
                }
              }
            ]
    ),
    ...(LANG === 'all'
            ? cambodiaLanguages.map(lang => ({
              name: `goCambodia-${lang}`,
              testDir: './tests/goCambodiaOnlineTST',
              use: {
                ...devices['Desktop Chrome'],
                baseURL: `${process.env.CAMBODIA}${lang}/`,
                launchOptions: {
                  args: ['--ignore-certificate-errors'],
                  headless: true
                }
              }
            }))
            : [
              {
                name: 'goCambodia',
                testDir: './tests/goCambodiaOnlineTST',
                use: {
                  ...devices['Desktop Chrome'],
                  baseURL: `${process.env.CAMBODIA}${urlLang}/`,
                  launchOptions: {
                    args: ['--ignore-certificate-errors'],
                    headless: true
                    
                  }
                }
              }
            ]
    ),
      ...(LANG === 'all'
              ? indiaLanguages.map(lang => ({
                  name: `visaToIndia-${lang}`,
                  testDir: './tests/visaToIndiaTST',
                  use: {
                      ...devices['Desktop Chrome'],
                      baseURL: `${process.env.INDIA}${lang}/`,
                      launchOptions: {
                          args: ['--ignore-certificate-errors'],
                          headless: true
                      }
                  }
              }))
              : [
                  {
                      name: 'visaToIndia',
                      testDir: './tests/visaToIndiaTST',
                      use: {
                          ...devices['Desktop Chrome'],
                          baseURL: `${process.env.INDIA}${urlLang}/`,
                          launchOptions: {
                              args: ['--ignore-certificate-errors'],
                              headless: true

                          }
                      }
                  }
              ]
      ),
    {
      name: 'visaToSaudiArabia',
      testDir: './tests/visaSaudiArabiaTST', // ścieżka do pliku z testami 
      use: { 
        ...devices['Desktop Chrome'],
        userAgent: 'Netgomon',
        baseURL: process.env.SAUDIARABIA,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
      }
    }
    },
    {
      name: 'omanEvisa',
      testDir: './tests/omanEvisaTST', // ścieżka do pliku z testami 
      use: { 
        ...devices['Desktop Chrome'],
        userAgent: 'Netgomon',
        baseURL: process.env.OMAN,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
      }
    }
    },
    {
      name: 'azEvisa',
      testDir: './tests/azEvisaTST', // ścieżka do pliku z testami 
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: process.env.AZ,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
      }
    }
    },
        ...(LANG === 'all'
            ? basicLanguages.map(lang => ({
              name: `tanzaniaVisa-${lang}`,
              testDir: './tests/tanzaniaVisaTST',
              use: {
                ...devices['Desktop Chrome'],
                baseURL: `${process.env.TANZANIA}${lang}/`,
                launchOptions: {
                  args: ['--ignore-certificate-errors'],
                  headless: true
                }
              }
            }))
            : [
              {
                name: 'tanzaniaVisa',
                testDir: './tests/tanzaniaVisaTST',
                use: {
                  ...devices['Desktop Chrome'],
                  baseURL: `${process.env.TANZANIA}${urlLang}/`,
                  launchOptions: {
                    args: ['--ignore-certificate-errors'],
                    headless: true
                  }
                }
              }
            ]
    ),
    {
      name: 'visaForTurkey',
      testDir: './tests/visaForTurkeyTST', // ścieżka do pliku z testami
      use: {
        ...devices['Desktop Chrome'],
        userAgent: 'Netgomon',
        baseURL: process.env.TURKEY,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
        }
      }
      },
      {
      name: 'evisaExpress',
      testDir: './tests/evisaExpressTST', // ścieżka do pliku z testami
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.EE,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
        }
      }
      },
      {
        name: 'passporta',
        testDir: './tests/passportaTST', // ścieżka do pliku z testami
        use: {
          ...devices['Desktop Chrome'],
          userAgent: 'Netgomon',
          baseURL: process.env.PASSPORTA,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
            args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
            headless: true
          }
        }
      },
      {
      name: 'vignetteAustria',
      testDir: './tests/vignetteAustriaTST', // ścieżka do pliku z testami
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.AUSTRIAVIGNETTE,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
        }
      }
      },
    {
      name: 'vignetteCzech',
      testDir: './tests/vignetteCzechTST', // ścieżka do pliku z testami
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.CZECHVIGNETTE,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
          headless: true
        }
      }
    },
  {
      name: 'vignetteSwitzerland',
      testDir: './tests/vignetteSwitzerlandTST', // ścieżka do pliku z testami
      use: {
          ...devices['Desktop Chrome'],
          baseURL: process.env.SWITZERLANDVIGNETTE,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
              args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
              headless: true
          }
      }
  },
  {
      name: 'vignetteSlovenia',
      testDir: './tests/vignetteSloveniaTST', // ścieżka do pliku z testami
      use: {
          ...devices['Desktop Chrome'],
          baseURL: process.env.SLOVENIAVIGNETTE,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
              args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
              headless: true
          }
      }
  },
  {
      name: 'vignetteSlovakia',
      testDir: './tests/vignetteSlovakiaTST', // ścieżka do pliku z testami
      use: {
          ...devices['Desktop Chrome'],
          baseURL: process.env.SLOVAKIAVIGNETTE,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
              args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
              headless: true
          }
      }
  },
  {
      name: 'vignetteBulgaria',
      testDir: './tests/vignetteBulgariaTST', // ścieżka do pliku z testami
      use: {
          ...devices['Desktop Chrome'],
          baseURL: process.env.BULGARIAVIGNETTE,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
              args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
              headless: true
          }
      }
  },
  {
      name: 'vignetteHungary',
      testDir: './tests/vignetteHungaryTST', // ścieżka do pliku z testami
      use: {
          ...devices['Desktop Chrome'],
          baseURL: process.env.HUNGARYVIGNETTE,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
              args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
              headless: true
          }
      }
  },
  {
      name: 'vignetteRomania',
      testDir: './tests/vignetteRomaniaTST', // ścieżka do pliku z testami
      use: {
          ...devices['Desktop Chrome'],
          baseURL: process.env.ROMANIAVIGNETTE,
          launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
              args: ['--ignore-certificate-errors'], // ignorowanie certyfikatu
              headless: true
          }
      }
  },



    // {
    //    name: 'Przeglądarka Firefox',
    //    use: { 
    //     ...devices['Desktop Firefox'],
    //    launchOptions: {
    //     args: ['--ignore-certificate-errors']
    //  }
    // }
    // }
    //   {
    //     name: 'webkit',
    //     use: { ...devices['Desktop Safari'] },
    //     launchOptions: {
    //       args: ['--ignore-certificate-errors']
    //   }
    // }
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
};

export default config;
