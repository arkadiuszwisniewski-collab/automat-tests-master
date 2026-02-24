# PROJEKT TESTÓW AUTOMATYCZNYCH DLA WSZYSTKICH SATELITEK
## Założenia projektu
Testy automatyczne piszemy w języku TypeScript z wykorzystaniem frameworka Playwright.
W projekcie stosujemy wzorzec projektowy POM, który umożliwia łatwiejsze utrzymanie testów oraz zwiększa ich czytelność i skalowalność.

### Struktura projektu
```
│
├── .github                     # Konfiguracje GitHub
├── .idea                       # Ustawienia projektu dla IDE (np. IntelliJ)
├── Data                        # Folder z plikami danych
│   ├── calendar.ts             # Plik z mapowanymi kalendarzami
│   ├── captcha.ts              # Plik zawierający obejście captcha
│   ├── data.csv                # Plik z naszymi danymi wejściowymi do testów
│   └── dbConnections.ts        # Plik z konfiguracją połączenia z bazą danych
├── nationality                 # Przykładowy folder
│   ├── nationality.json        # Plik zawierający country_id oraz nazwy narodowści
│   └── otherNationality.json   # Plik zawierający drugą część country_id oraz nazwy narodowści
├── page                        # Folder zawierający foldery ze lokatorami satelitek
│   ├── applyForestaPage        # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę USA
│   ├── etaAustraliaOnlinePage  # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Australia
│   ├── etaCanadaOnlinePage     # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Canada
│   ├── evisaBahrainPage        # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Bahrain
│   ├── eVisaKenyaPage          # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Kenya
│   ├── eVisaVietnamPage        # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Vietnam
│   ├── goCambodiaOnlinePage    # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Cambodia
│   ├── goEthiopiaPage          # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Ethiopia
│   ├── goMyanmarPage           # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Myanmar
│   ├── omanEvisaPage           # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Oman
│   ├── SecurePaymentPage       # Folder zawiera lokatory ze strony płatności oraz płatność testową na SecurePayments
│   ├── tanzaniaVisaPage        # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Tanzania
│   ├── thanksPage              # Folder zawiera lokatory ze strony podsumowania złozenia wniosku
│   ├── visaForEgyptPage        # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Egypt
│   ├── visaForTurkeyPage       # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Turcja
│   ├── visaSaudiArabiaPage     # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Saudi Arabia
│   ├── visaSriLankaPage        # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę Srilanka
│   └── visaToIndiaPage         # Folder zawiera lokatory ze stron HomePage oraz FormularzPage na satelitkę India
├── tests
│   ├── applyForestaTst         # Folder zawiera testy na satelitkę USA
│   ├── etaAustraliaOnlineTST   # Folder zawiera testy na satelitkę Australie
│   ├── etaCanadaOnlineTST      # Folder zawiera testy na satelitkę Canada
│   ├── evisaBahrainTST         # Folder zawiera testy na satelitkę Bahrain
│   ├── eVisaKenyaTST           # Folder zawiera testy na satelitkę Kenya
│   ├── eVisaVietnamTST         # Folder zawiera testy na satelitkę Vietnam
│   ├── goCambodiaOnlineTST     # Folder zawiera testy na satelitkę Cambodie
│   ├── goEthiopiaTST           # Folder zawiera testy na satelitkę Ethiopia
│   ├── goMyanmarTST            # Folder zawiera testy na satelitkę Myanmar
│   ├── omanEvisaTST            # Folder zawiera testy na satelitkę Oman
│   ├── tanzaniaVisaTST         # Folder zawiera testy na satelitkę Tanzania
│   ├── VisaForEgyptTST         # Folder zawiera testy na satelitkę Egypt
│   ├── visaForTurkeyTST        # Folder zawiera testy na satelitkę Turkey
│   ├── visaSaudiArabiaTST      # Folder zawiera testy na satelitkę Saudi Arabia
│   ├── visaSriLankaTST         # Folder zawiera testy na satelitkę SriLanka
│   ├── visaToIndiaTST          # Folder zawiera testy na satelitkę India
├── .env.prod                   # Plik zawierający linki produkcyjne do satelitek
├── .env.tst                    # Plik zawierający linki testowe do satelitek
├── .env-example                # Przykładowy plik zawierający konfigurację
├── .gitignore                  # Plik określa, które pliki i katalogi powinny być ignorowane przez system GIT
├── .gitlab-ci.yml              # Plik konfiguracyjny GitLab CI/CD który definiuje precesy automatyzacji
├── buildspec.yml               # Plik konfiguracyjny AWS CodeBuild do definiowania kroków procesu budowania
├── package-lock.json           # Plik generowany automatycznie przez npm
├── package.json                # Główny plik konfiguracyjny projektu Node.js
├── playwright.config.ts        # Konfiguruje framework Playwright do testów end-to-end
└── README.md                   # Dokumentacja projektu
```


### Instalacja i uruchomienie testów Playwright

***
1. Pobierz i zainstaluj [NODE](https://nodejs.org/en)

2. Zainstaluj zalezności pakietów:
```
npm install
npm install --save-dev cross-env
```
3. Sprawdz wersje:
```
node -v
npm -v
git --version
```
4. Zainstaluj playwright
```
npx playwright install
```
5. Stwórz plik .env i uzupełnij jego dane zgodnie z plikiem .env-example.
```
.env-example -> .env
```
6. Testy włączamy za pomocą komendy:
```
npm run nazwaSatelitki - jezeli chcemy włączyć testy na testowym środowisku
```

```
npm run nazwaSatelitki:prod - jezeli chcemy włączyć testy na prod
```
* komendy najlepiej uruchamiać w konsoli linux/macOS
* komendy i nazwysatelitek znajdziesz w pliku package.json.

## Inne komendy do uruchomienia testów
1. Odpalenie testów dla jednego lub wszystkich języków dla wiz
```
"LANG=all npm run <nazwa satelitki>" -> uruchamia testy we wszystkich językach
"LANG=de npm run <nazwa satelitki>" -> uruchamia testy dla konkretnego języka
"LANG=en npm run <nazwa satelitki>" -> standardowy angielski
wa satelitki>:prod" -> odpalenie na prod. działają wszystkie komendy, wystarczy dodac do nazwy satelitki :prod

1a. Odpalenie testów dla winiet (chwilowo tylko austria, czechy i szwajcaria)
```
* local: ```npm run vignette:<destynacja winiety>``` 
* prod: ```npm run vignette:<destynacja winiety>:prod```
```
2. Odpalenie testów w podstawowej ścieżce (smoke) oraz wszystkie casy (regression)

Smoke tests - odpalane po każdym deployu, żeby sprawdzić czy działa podstawowa funkcjonalność
* local: ```npm run <nazwa satelitki>:smoke ```
* prod: ```npm run <nazwa satetelitki>:prod:smoke```

Regression tests - odpalane wszystkie przypadki testowe, najlepiej w cronie np. raz dziennie
* local: ```npm run <nazwa satelitki>:regression```
* prod: ```npm run <nazwa satelitki>:prod:regression```
3. Przygotowanie wniosków do automatu visa-maker-for-partner-rtg

    * Oman
    
      Testy puszczane lokalnie pod vmprtg
      * ```npm run oman:ft```--> Tworzy wniosek pod vmprtg zwykła wiza + fastTrack
      * ```npm run oman:gcc``` --> Tworzy wniosek pod vmprtg z GCC z uploadem zdjęć na satelitce
      * ```npm run oman:both``` --> Tworzy wniosek pod vmprtg z GCC z uploadem zdjęć na satelitce i z FastTrackiem

    * Saudi Arabia  
  Testy puszczane lokalnie pod vmprtg
      * ```npm run saudi:ft``` --> Tworzy wniosek pod vmprtg zwykła wiza + fastTrack
      * ```npm run saudi:gcc"``` --> Tworzy wniosek pod vmprtg z GCC z uploadem zdjęć na satelitce

    * Egypt  
  Testy puszczane lokalnie pod vmprtg
      * ```npm run egypt:gcc``` --> Tworzy wniosek pod vmprtg z GCC z uploadem zdjęć na satelitce

4. Przygotowanie wniosków do automatu visa-maker-australia
     
     * ```LANG=en npm run australia:vma``` -> tworzy wniosek na satelitce Australii pod visa-maker-australia


## Tworzenie testów automatycznych
1. Utwórz folder z nazwa satelitki w folderze page.
2. Utwórz pliki o nazwach nazwaSatelitkiFrom.ts oraz nazwaSatelitkiHomePage.ts w folderze page/twojaSatelitka.
3. Utwórz folder o nazwie twojej satelitki z dopiskiem TST w folderze tests.
4. Utwórz plik o nazwie nazwaTwojejSatelitki.spec.ts w folderze tests/twojaSatelitkaTST/.
5. Mozesz skopiować importy/deklaracje class/sczytywanie plików/pętle test.beforeEach do swojego pliku z testami.
6. Wróć na przykład do nazwaSatelitkiFrom.ts wrzuć ```import import { Locator, Page } from "@playwright/test";```
7. Zadeklaruj klasę exportową aby była dostępna w projekcie.
8. W klasie deklarujesz  ```readonly nazwy_lokatorów : Locator;```
9. Następnie utwórz constructor w którym przechwytujesz stronę Page:page  ```constructor(page: Page)```
10. W tym konstruktorze tworzysz swoje locatory, podajesz nazwę lokatoru oraz patha do niego.
Przykład:
``` this.purposeOfVisit = page.locator('#form-field-dov-purpose'); ```
11. Do wyciągania locatorów ze ston uzywamy komendy:
``` npx playwright codegen link_do_satelitki ```
Lub korzystamy ze wtyczki [SelectorHubs](https://selectorshub.com/);
12. Gdy mamy rozpisane locatory wracamy do pliku ze swoimi testami.
13. Podmieniamy importy na swoje satelitki:
```
let vietnamSattelite: VietnamSattelite;
let eVisaVietnamHomePage: EVisaVietnamHomePage
oraz
import { EVisaVietnamHomePage } from "../../page/eVisaVietnamPage/eVisaVietnamHomePage";
import { VietnamSattelite } from '../../page/eVisaVietnamPage/eVisaVietnamPage';
```
14. ThanksPage oraz SecurePayments zostawiamy.
15. Tworzymy test i uzywamy na początku pętli która jest potrzebna do sczytywana wartości z naszego excela:
```
for (const record of records) {
test('Complete form and proceed', async ({ page }) =>
    {
    nazwasatelitki.lokator/metoda();
    tutaj rozpisujemy testy step by step
    });
```
16. Wchodzimy do pliku playwright.config.ts
17. Kopiujemy ostatni projekt i podmieniamy tam link z naszej satelitki, zmieniamy nazwę na naszą oraz ściekę.
```
{
      name: 'nazwaSatelitki',
      testDir: './tests/NazwaFolderuZTestamiNaszejSatelitki', // ścieżka do pliku z testami
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.NazwaSatelitki,
        launchOptions: { // tutaj wpisujemy opcje w jakich odpalamy przeglądarkę
          args: ['--ignore-certificate-errors'] // ignorowanie certyfikatu
        }
    }
}
```
18. Następnie dodajemy linki prodowe do .env.prod oraz testowe do .env.tst
19. Wchodzimy do package.json i dodajemy skrypty do uruchomienia testów na środowisku prod i tst.
20. Uruchamiamy testy komendą ```npm run nazwasatelitki``` lub ```npm run nazwasatelitki:prod```

### WAŻNE RZECZY

* Gdy wrzucamy rzeczy do repozytorium najlepiej nie uzywać ``` git add . ```
* Zamiast tego uzywamy ``` git add nazwaPliku ``` wtedy unikniemy wrzucania jakiś nieporządanych plików
* Mozemy uruchamiac testy w podglądzie na zywo:
```{
  Plik playwright.config.ts
  
      name: 'eVisaVietnam',
      testDir: './tests/eVisaVietnamTST',
      use: { 
        ...devices['Desktop Chrome'],
        baseURL: process.env.VIETNAM,
        launchOptions: { 
          args: ['--ignore-certificate-errors'],
          headless: false <========================  w tym miejscu dopisujemy komednę
        }
      }
    },
```

* Testy ee - w pliku json (eeDestinations.json) znajduje się lista destynacji do wywołania po każdym deployu (smoke) oraz w cronie np. raz dziennie (regression) 
* Jeśli po odpaleniu testów ee pokazuje się błąd ```'TEST_TYPE' is not recognized as an internal or external command,``` należy zainstalować bibliotekę cross-env: ```npm install --save-dev cross-env```

### Dane testowe
Dane testowe znajdują się w folderze data.
Dane są podzielone na wizowe oraz winietowe.

Zasada w obrębie wiz/winiet jest taka, że jeśli dana powtarza się w minimum trzech różnych testach (destynacjach) to wpisujemy ją w pliku shared[Produkt]Data.csv. Jeśli dana pojawia się tylko dla konkretnej destynacji lub w dwóch destynacjach wpisujemy ją w - odpowiednio - foler: [Produkt]Destination/nazwa_destynacji.csv.

Wybór skąd mają być pobierane dane wpisany jest w pliku utils/loadTestData.ts. Generalnie zasada jest taka, że jeśli w pliku z daną destynacją jest jakaś dana to ma pierwszeństwo nad plikiem shared.

Dane do formularzy kontaktowych znajdują się w pliku data/contactForm.csv