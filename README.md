# KampusAZ - React Redux (Part 1)

KampusAZ, Holberton School tələbələri üçün hazırlanmış sadə bir portal nümunəsidir. Bu layihənin əsas məqsədi React tətbiqində state idarəetməsini Redux Toolkit vasitəsilə həyata keçirməkdir.

Bu layihədə istifadəçi autentifikasiyası, kursların idarə olunması və bildirişlərin idarə olunması Redux Store vasitəsilə həyata keçirilir.

---

# İstifadə olunan texnologiyalar

- React
- Redux Toolkit
- React Redux
- Vite
- Jest
- React Testing Library
- Babel

---

# Layihə strukturu

```
kampusaz/
│
├── public/
│   └── notifications.json
│
├── src/
│   ├── app/
│   │   ├── store.js
│   │   └── rootReducer.js
│   │
│   ├── assets/
│   ├── hooks/
│   ├── pages/
│   ├── tests/
│   ├── utils/
│   │
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Header.jsx
│   │   ├── CourseList.jsx
│   │   └── NotificationList.jsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── authSlice.js
│   │   │   └── authSlice.spec.js
│   │   │
│   │   ├── courses/
│   │   │   ├── coursesSlice.js
│   │   │   └── coursesSlice.spec.js
│   │   │
│   │   └── notifications/
│   │       ├── notificationsSlice.js
│   │       └── notificationsSlice.spec.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── babel.config.cjs
├── jest.config.cjs
├── jest.setup.js
└── package.json
```

---

# Quraşdırma

Layihəni klonlayın

```bash
git clone <repository-url>
```

Layihəyə daxil olun

```bash
cd kampusaz
```

Asılılıqları quraşdırın

```bash
npm install
```

---

# Layihəni işə salmaq

```bash
npm run dev
```

---

# Testləri işə salmaq

```bash
npm test
```

və ya

```bash
npx jest
```

---

# Layihənin funksionallığı

## Auth Slice

- İstifadəçi daxil ola bilir.
- İstifadəçi çıxış edə bilir.
- İstifadəçi məlumatı Redux Store-da saxlanılır.

---

## Courses Slice

- Kurslar əlavə olunur.
- Kurs seçilə bilir.
- Kurs seçimi ləğv oluna bilir.

---

## Notifications Slice

- Bildirişlər saxlanılır.
- Bildiriş oxunmuş kimi işarələnir.
- Bildiriş filtri dəyişdirilir.
- Loading və Error vəziyyətləri idarə olunur.

---

## Async Operations

Layihədə Redux Toolkit-in `createAsyncThunk` funksiyasından istifadə olunmuşdur.

`fetchNotifications` funksiyası:

- notifications.json faylını oxuyur
- loading vəziyyətini idarə edir
- uğurlu cavabı Store-a yazır
- xəta baş verərsə error sahəsini doldurur

---

# İstifadə olunan Redux xüsusiyyətləri

- configureStore
- combineReducers
- createSlice
- createAsyncThunk
- useSelector
- useDispatch
- Provider
- extraReducers

---

# Testlər

Layihədə aşağıdakı testlər yazılmışdır.

### Slice testləri

- Auth Slice
- Courses Slice
- Notifications Slice

### Component testləri

- Login
- Header
- CourseList
- NotificationList

---

# Layihənin məqsədi

Bu layihənin məqsədi React tətbiqində Redux Toolkit istifadə etməklə state idarəetməsini öyrənmək, komponentlər arasında props drilling problemini aradan qaldırmaq və tətbiqin daha oxunaqlı və idarəolunan olmasını təmin etməkdir.

---

# Müəllif

**Firudin Maniyev**