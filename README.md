# SaintStream — Film və Serial Platforması

Film və serial platforması: ana səhifə, detay səhifəsi, Firebase ilə qeydiyyat və giriş, TMDB API ilə real məlumat. **Next.js 14 (App Router)**, **Tailwind CSS 3**, **Firebase Authentication** və **TMDB API v3** ilə qurulub. Dizayn Figma ekranlarına əsaslanır.

**Canlı demo:** [https://sainstream-movie.vercel.app/](https://sainstream-movie.vercel.app/)

**Repo:** [github.com/togrulhuseynli05/saintstream-movie](https://github.com/togrulhuseynli05/saintstream-movie)

---

## Ekran görüntüləri

### Ana səhifə

![Navbar və Hero slider](docs/screenshots/01-hero.png)
![Just Release sırası](docs/screenshots/02-just-release.png)
![Popular of the week və Featured](docs/screenshots/03-featured.png)
![Movies, Series və Korean Series](docs/screenshots/04-sections.png)
![Movies On Awards, Fast və Live](docs/screenshots/05-bottom-grid.png)
![Footer](docs/screenshots/06-footer.png)

### Detay səhifəsi

![Detay hero və düymələr](docs/screenshots/07-detail-hero.png)
![Story Line və Top Cast](docs/screenshots/08-detail-storyline-cast.png)
![Epizod siyahısı](docs/screenshots/09-detail-episodes.png)
![Similar Movies](docs/screenshots/10-detail-similar.png)
![404 Found](docs/screenshots/11-404-not-found.png)

Desktop ilə tablet görünüşü demək olar ki eynidir.

### Mobil görünüş

![Hero slider](docs/screenshots/12-hero.png)
![Navbar](docs/screenshots/13-hero-button.png)
![Just Release sırası və Popular of the week](docs/screenshots/14-just-release.png)
![Featured](docs/screenshots/15-featured.png)
![Movies, Series və Korean Series](docs/screenshots/16-sections.png)
![Movies On Awards](docs/screenshots/17-bottom-grid-1.png)
![Fast və Live](docs/screenshots/18-bottom-grid-2.png)
![Footer](docs/screenshots/19-footer-end.png)
![404 Found](docs/screenshots/20-404-not-found.png)

---

## Xüsusiyyətlər

### Ana səhifə (`/`)

- **Hero slider:** TMDB-dən həftənin trend 5 filmi və serialı. 5 saniyədən bir avtomatik keçid. Nöqtəyə klik həmin slayda keçirir və sayğacı sıfırlayır.
- **Platformalar:** ABŞ-da yayımlayan platformaların loqoları.
- **Kart sıraları:** Just Release, Movies, Series və Korean Series. Hamısı eyni `MovieSection` və `MovieCard` komponentlərindən qurulub.
- **Popular of the week:** populyarlığa görə 1–10 sıra.
- **Featured:** bu gün trend olan 4 film. Karta klik edəndə sol məzmun və arxa fon dəyişir. "Read more" mətni açıb-bağlayır.
- **Movies On Awards:** ən yüksək reytinqli filmlər, dairəvi keçidli oxlar.
- **Fast və Live:** tezliklə çıxacaq filmlər və hazırda yayımlanan seriallar, hər səhifədə 4 kart, oxlarla keçid.
- **Add Watchlist:** vizual toggle (məlumat saxlanmır).

### Kartlar

- Kartın üzərinə gələndə yalnız poster böyüyür. Kart çərçivədən çıxmır.
- Film adı tam görünür: 2 sətirə qədər sarılır. Daha uzundursa sonunda `...` olur, tam ad isə siçan üzərinə gələndə görünür.

### Sıraların idarə olunması

- Oxlar yalnız **Movies On Awards**, **Fast** və **Live** bölmələrindədir.
- Qalan bütün sıralar **kompüterdə** siçanın sol düyməsini basıb saxlayaraq sürüklənir, **telefonda** barmaqla sürüşdürülür.
- Sürükləyəndə kartın üzərində buraxmaq kartı açmır. Sadə klik isə normal işləyir.

### Footer

- Sosial ikonlar `public/icons/` qovluğundakı SVG fayllardır: Instagram, Facebook, X (Twitter), Google.
- Twitter ikonu artıq X logosudur, Simple Icons-un `x` ikonu istifadə olunub.

### Detay səhifəsi (`/movie/{id}`, `/series/{id}`)

- Məlumat TMDB-dən **serverdə** çəkilir və bir saat yadda saxlanılır.
- **Hero:** arxa fon, tip etiketi, ad, müddət və ya epizod sayı, il, janrlar. "Continue Watching", "Add Watchlist", "Download", "Share" və "Like" düymələri (vizual).
- **Story Line:** mətn 3 sətirə qısalır, "More" və "Less" ilə açılıb-bağlanır.
- **Top Cast:** TMDB-dən ilk 10 aktyor, dairəvi şəkillər və personaj adları.
- **Məzmun tabları:** Episode, Universe, News, Reviews. Aktiv tabın altında yaşıl xətt var. Yalnız Episode aktivdir.
- **Epizodlar (serial):** sezonlar TMDB-dən gəlir. Sezon dropdown-u dəyişəndə həmin sezonun epizodları yüklənir.
- **Similar Movies:** TMDB-dən oxşar ilk 10 nəticə.
- Yanlış tip və ya id üçün 404 səhifəsi.

### Autentifikasiya (Firebase)

- **Qeydiyyat:** username, email, şifrə (minimum 8 simvol), təkrar şifrə və şərtlərlə razılıq. Firebase-də hesab yaradılır, username `displayName` kimi yazılır.
- **Giriş:** email və şifrə ilə. Yanlış məlumatda Firebase xəta kodu aydın mesaja çevrilib göstərilir.
- **Şifrə sıfırlama:** email daxil edilir, Firebase sıfırlama linki göndərir, təsdiq ekranı açılır. "Resend" ilə yenidən göndərmək olur.
- **Sessiya:** səhifə yenilənəndə istifadəçi çıxmır. Giriş olanda Navbar-da baş hərfli avatar çıxır, avatara klik edib Logout etmək olur.
- **Validasiya:** həm formada (boş sahə, email formatı, şifrə uzunluğu, şifrənin təkrarı), həm də Firebase xətalarında istifadəçiyə oxunaqlı mesaj göstərilir.

### Ümumi

- **Responsive:** desktop, tablet və mobil. 768px-dən kiçik ekranda hamburger menyu, auth modalı tam ekran.
- **Yüklənmə və xəta:** hər bölmənin öz skeleton və xəta halı var. Bir bölmə xəta versə, digərləri işləyir.
- **Performans:** ekranın yuxarısındakı şəkillər `priority` ilə yüklənir.
- **Favicon:** `app/icon.svg`.

## Marşrutlar

| Ünvan | Nə göstərir |
| --- | --- |
| `/` | Ana səhifə |
| `/movie/550` | Fight Club (nümunə) |
| `/series/100088` | The Last of Us (nümunə) |
| `/movie/abc`, `/series/abc` | 404 (id rəqəm deyil) |
| `/movie/999999999` | 404 (TMDB-də belə film yoxdur) |
| `/series/tlou` | 404 (köhnə mock id artıq işləmir) |

Detay ünvanındakı id TMDB-dəki rəqəmdir. Onu `themoviedb.org` saytındakı URL-dən götürə bilərsiniz. Məsələn, `themoviedb.org/movie/550-fight-club` ünvanında id `550`-dir.

## Texnologiyalar

- [Next.js 14.2](https://nextjs.org/) (App Router)
- [React 18.3](https://react.dev/)
- [Tailwind CSS 3.4](https://tailwindcss.com/)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [TMDB API v3](https://developer.themoviedb.org/reference/intro/getting-started)
- JavaScript (TypeScript istifadə olunmur)

## Qovluq strukturu

```text
saintstream-next/
├── app/
│   ├── [type]/
│   │   └── [id]/
│   │       └── page.jsx            # Detay səhifəsi (/movie/{id}, /series/{id})
│   ├── globals.css                 # Tailwind direktivləri və komponent sinifləri
│   ├── icon.svg                    # Saytın ikonu (favicon)
│   ├── layout.jsx                  # Navbar və Footer (bütün səhifələrdə)
│   └── page.jsx                    # Ana səhifə (/)
├── components/
│   ├── auth/                       # Login, Register və Forgot Password modalları
│   │   ├── AuthModal.jsx           # Modal wrapper, başlıq və ortaq input stilləri
│   │   ├── ForgotPasswordModal.jsx # Şifrə sıfırlama (2 mərhələ)
│   │   ├── LoginModal.jsx          # Giriş formu (Firebase)
│   │   ├── PasswordInput.jsx       # Göz ikonlu şifrə inputu
│   │   └── RegisterModal.jsx       # Qeydiyyat formu (Firebase)
│   ├── detail/                     # Detay səhifəsi komponentləri
│   │   ├── ContentTabs.jsx         # Episode, Universe, News, Reviews tabları
│   │   ├── DetailHero.jsx          # Arxa fon, ad, metadata və düymələr
│   │   ├── EpisodeCard.jsx         # Epizod kartı və progress bar
│   │   ├── EpisodeList.jsx         # Sezon üzrə epizodlar (TMDB)
│   │   ├── SeasonDropdown.jsx      # Sezon seçimi
│   │   ├── SimilarMovies.jsx       # Oxşar filmlər və seriallar
│   │   ├── StoryLine.jsx           # Təsvir, More / Less
│   │   └── TopCast.jsx             # Aktyorlar sırası
│   ├── home/                       # Ana səhifə bölmələri
│   │   ├── AwardsSlider.jsx        # Movies On Awards (dairəvi oxlarla)
│   │   ├── FastLiveColumn.jsx      # Fast və Live (4-4 oxlarla)
│   │   ├── FeaturedSection.jsx     # Featured in SaintStream
│   │   ├── HeroBanner.jsx          # Hero slider (5 saniyə)
│   │   ├── MovieSection.jsx        # Just Release, Movies, Series, Korean Series
│   │   ├── PlatformRow.jsx         # Platforma loqoları
│   │   └── PopularOfWeek.jsx       # Popular of the week (1–10)
│   ├── layout/                     # Ümumi hissələr
│   │   ├── Footer.jsx              # Sloqan, sosial ikonlar, linklər
│   │   └── Navbar.jsx              # Menyu, Login / Sign up, avatar və Logout
│   ├── ui/                         # Təkrar istifadə olunan parçalar
│   │   ├── DragRow.jsx             # Siçanla sürüklənən sıra
│   │   ├── Img.jsx                 # next/image sarğısı
│   │   ├── MovieCard.jsx           # Film kartı (bütün sıralarda)
│   │   ├── SectionHeader.jsx       # Bölmə başlığı (oxlar üçün yer)
│   │   └── SectionState.jsx        # Yüklənir / xəta / məzmun halı
│   └── HomePage.jsx                # Ana səhifə bölmələrinin yığılması
├── docs/
│   └── screenshots/                # README üçün ekran görüntüləri
├── hooks/
│   ├── useAuth.js                  # Firebase: giriş, qeydiyyat, çıxış, şifrə sıfırlama
│   ├── useAuthModal.js             # Modalın açıq olması və tipi
│   ├── useDragScroll.js            # Siçanla sürükləmə
│   └── useTMDB.js                  # TMDB datası: loading, error, data
├── lib/
│   ├── firebase.js                 # Firebase app və auth instance
│   └── tmdb.js                     # Bütün TMDB sorğuları və data formatlaması
├── public/
│   ├── icons/                      # Sosial ikonlar (SVG)
│   │   ├── facebook.svg
│   │   ├── google.svg
│   │   ├── instagram.svg
│   │   └── twitter.svg
│   └── images/                     # Statik şəkillər (test şəkli: Thor_poster_02.webp)
├── utils/
│   ├── format.js                   # 160 dəqiqə → 2h40m
│   └── links.js                    # Karttan detay ünvanı yaradır
├── .env.local                      # API açarları (GitHub-a göndərilmir)
├── .gitignore
├── next.config.js                  # TMDB şəkilləri üçün icazə
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
└── tailwind.config.js
```

`.next/` və `node_modules/` qovluqları build və paket quraşdırması zamanı yaranır və `.gitignore`-dadır.

## Texniki qərarlar

- **Ana səhifə client-side:** hər bölmə `SectionState` və `useTMDB` ilə öz datasını çəkir. Biri xəta versə, digərləri işləyir.
- **Detay səhifəsi server-side:** `app/[type]/[id]/page.jsx` async server komponentdir və TMDB-dən serverdə məlumat çəkir. Buna görə GitHub Pages kimi statik export dəstəklənmir, deploy Vercel üzərindədir.
- **Data formatlaması:** TMDB cavabı `lib/tmdb.js`-dəki `toCard` funksiyası ilə komponentlərin gözlədiyi formaya çevrilir. Komponentlər TMDB-nin strukturunu bilmir.
- **Auth:** bütün Firebase çağırışları `hooks/useAuth.js`-dədir. Formalar yalnız `login`, `register`, `resetPassword` və `logout` funksiyalarını çağırır.
- **Modal sistemi:** `useAuthModal` modalın tipini (login, register, forgot) idarə edir. `AuthModal` wrapper-i üçü üçün eynidir.
- **Kart hover-i:** kartın özü hərəkət etmir, yalnız poster içindəki şəkil böyüyür. Bu, çərçivədən çıxmanın qarşısını alır.

## Quraşdırma

### Tələblər

- Node.js 18.17 və ya daha yeni (tövsiyə: 20 LTS)
- npm
- TMDB hesabı
- Google hesabı (Firebase üçün)

### 1. TMDB API key

1. [themoviedb.org](https://www.themoviedb.org/) saytında hesab yaradın.
2. **Settings → API** bölməsinə keçin.
3. **API Key (v3 auth)** dəyərini kopyalayın. Read Access Token yox.

### 2. Firebase layihəsi

1. [console.firebase.google.com](https://console.firebase.google.com) → **Add project** → layihə adı, məsələn `saintstream`.
2. **Build → Authentication → Get started**.
3. **Sign-in method** tabında **Email/Password** provider-ini **Enable** edin və **Save** basın.
4. **Authentication → Settings → Authorized domains** bölməsində `localhost` var. Vercel domeninizi əlavə edin: `sainstream-movie.vercel.app`.
5. **⚙ → Project settings → General → Your apps → Web (</>)** ilə veb tətbiqi əlavə edin. `firebaseConfig` obyektindəki dəyərləri kopyalayın. `measurementId` lazım deyil.

### 3. Layihəni yükləyin

```bash
git clone https://github.com/togrulhuseynli05/saintstream-movie.git
cd saintstream-movie
npm install
```

### 4. `.env.local` faylı

Layihənin kökündə (`package.json` ilə eyni qovluqda) `.env.local` faylı yaradın və 7 dəyişəni yazın:

```env
NEXT_PUBLIC_TMDB_API_KEY=
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Dəyərləri `=` işarəsindən sonra yazın, dırnaq işlətməyin. Fayl `.gitignore`-dadır, GitHub-a göndərilmir.

### 5. İşə salın

```bash
npm run dev
```

Brauzerdə [http://localhost:3000](http://localhost:3000) ünvanını açın. `.env.local`-ı dəyişdikdən sonra serveri dayandırıb yenidən başladın.

## Scriptlər

| Komanda | Təsvir |
| --- | --- |
| `npm run dev` | İnkişaf rejimi, dəyişikliklər dərhal görünür |
| `npm run build` | Production build |
| `npm run start` | Build olunmuş versiyanı işə salır (əvvəl `npm run build` lazımdır) |

## Problemlər və həlləri

| Əlamət | Səbəb və həll |
| --- | --- |
| Bölmələrdə "Məlumat yüklənə bilmədi" | `NEXT_PUBLIC_TMDB_API_KEY` yoxdur və ya səhvdir |
| Detay səhifəsi 404 verir | Id rəqəm deyil və ya TMDB-də belə məzmun yoxdur |
| `auth/unauthorized-domain` | Domen Firebase **Authorized domains** siyahısında yoxdur |
| `auth/operation-not-allowed` | Email/Password provider aktiv edilməyib |
| `auth/invalid-api-key` | `.env.local`-dakı Firebase dəyərləri səhvdir və ya dev serveri yenidən başladılmayıb |
| Navbar-da spinner həmişə fırlanır | Firebase dəyişənləri səhvdir. Konsolda xətaya baxın |
| Şəkillər görünmür | Şəkil yoxdursa placeholder göstərilir. TMDB şəkilləri üçün `next.config.js`-i yoxlayın |
| Footer ikonları görünmür | `public/icons/` qovluğunda fayl adları `instagram.svg`, `facebook.svg`, `twitter.svg`, `google.svg` olmalıdır |
| Yeni `.env` dəyəri tətbiq olunmur | Dev serveri dayandırıb yenidən başladın |

## Deploy (Vercel)

1. Vercel-də **Add New → Project** seçin və `saintstream-movie` repo-sunu import edin.
2. Framework avtomatik **Next.js** olmalıdır, Root Directory `./`.
3. **Settings → Environment Variables** bölməsinə yuxarıdakı 7 dəyişəni əlavə edin. Hər birini **Production**, **Preview** və **Development** üçün seçin.
4. Dəyişənləri əlavə etdikdən sonra **Deployments → ⋯ → Redeploy** edin. **Use existing Build Cache** qutusunu işarədən çıxarın.
5. Firebase **Authorized domains** siyahısında Vercel domeninin olduğunu yoxlayın.

Production branch `main`-dir. `main`-ə hər push yeni production deploy yaradır. Digər branch-lərdə preview linki yaranır. Preview linklərində Firebase girişi işləmirsə, həmin domeni də Authorized domains-ə əlavə edin.

## Git iş axını

- `main`: production branch. Vercel bu branch-dən deploy edir.
- `feature/*`: inkişaf branch-ləri. Yoxlanıldıqdan sonra `main`-ə birləşdirilir.

## Məlum məhdudiyyətlər

- **Açarlar brauzerdə görünür.** `NEXT_PUBLIC_` dəyişənləri belə işləyir, Firebase və TMDB açarları bu şəkildə istifadə olunur. Firebase-də **Authorized domains** və TMDB-də key məhdudiyyətləri ilə qoruyun. Həssas açarlar üçün sorğuları Route Handler vasitəsilə server tərəfdə etmək lazımdır.
- **Email doğrulaması yoxdur.** Qeydiyyatdan sonra email təsdiqlənmir.
- **Sosial girişlər yoxdur.** Google, GitHub və s. ilə giriş əlavə olunmayıb.
- **Şifrə sıfırlama linki Firebase-in öz səhifəsinə gedir.** Layihədə `/reset-password` səhifəsi yoxdur.
- **Watchlist, Like, Download, Share və Continue Watching** düymələri yalnız vizualdır, məlumat saxlanmır.
- **İzləmə tarixçəsi yoxdur.** Epizod progress-i həmişə 0% göstərilir.
- **Universe, News və Reviews** tabları hazırda "Yaxında" yazısı göstərir.
- **Trailer düyməsi** YouTube-da axtarışa yönləndirir, birbaşa trailer linki göstərilmir.
- **Platformalar** yalnız ABŞ (`US`) üçündür.
- **Movies On Awards** TMDB-nin "top rated" siyahısıdır, rəsmi mükafat siyahısı deyil.
- **Yaş reytinqi** TMDB-nin `adult` sahəsindən hesablanır, rəsmi sertifikat deyil.
- **Profil menyusu** xaricə klikdə bağlanmır. Yalnız Logout və ya avatara yenidən klik bağlayır.
- **Xəta halında** "Yenidən cəhd et" düyməsi yoxdur. Səhifəni yeniləmək lazımdır.
- **Dizayn ölçüləri** Figma ilə tam uyğun olmaya bilər.

## Növbəti mərhələlər

- Watchlist və izləmə tarixçəsinin Firestore-da saxlanması
- Email doğrulaması və Google ilə giriş
- Universe, News və Reviews tablarının məzmunu
- TMDB sorğularının Route Handler-ə keçirilməsi

## Müəllif

GitHub: [@togrulhuseynli05](https://github.com/togrulhuseynli05)