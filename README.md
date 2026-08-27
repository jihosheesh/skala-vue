# skala-vue

SKALA 판교 1반 Vue.js Composition API 실습 프로젝트입니다. 4일간 배운 내용(Props/Emits/Slot → Vue Router → Pinia → Axios/UI 라이브러리/배포)을 하나의 날씨 대시보드에 순서대로 이어 붙이면서, 각 단원에서 배운 개념을 실제로 어떻게 적용했고 왜 그렇게 구현했는지를 이 문서에 정리했습니다.

## 실행 방법

```sh
npm install
npm run dev
```

개발 서버가 켜지면 터미널에 표시되는 주소(기본값 <http://localhost:5173)로> 접속하면 됩니다.

날씨 대시보드(Weather Router 탭)는 OpenWeatherMap의 실제 API를 사용하므로, 프로젝트 루트에 `.env.local` 파일을 만들고 아래처럼 API Key를 넣어야 정상적으로 동작합니다. `.env.example`에 형식이 안내되어 있습니다.

```
VITE_OPENWEATHER_API_KEY=발급받은_키값
```

`.env.local`은 `.gitignore`에 등록되어 있어 Git 저장소에는 올라가지 않습니다. API 키처럼 노출되면 안 되는 값을 코드에 직접 적지 않고 환경 변수로 분리하는 이유가 바로 이것입니다.

```sh
npm run lint
```

`oxlint`(빠른 1차 검사) → `eslint`(Vue 전용 규칙 포함 정밀 검사) 순서로 실행되며, 자동으로 고칠 수 있는 부분은 `--fix`로 함께 처리됩니다.

```sh
npm run build
```

프로덕션 빌드 결과물은 `dist` 폴더에 생성됩니다. 환경 변수는 개발 중(`npm run dev`)에는 그때그때 읽히지만, 빌드 시점에는 실제 값으로 한 번 치환되어 결과물 안에 고정되므로, `.env.local`이 올바르게 채워진 상태에서 빌드해야 합니다.

## 화면 구성

앱 상단의 탭으로 각 단원의 실습 화면을 전환할 수 있습니다. 뒤 단원으로 갈수록 앞에서 배운 개념 위에 새 개념을 쌓아가는 구조라, 탭 순서 자체가 학습 순서와 같습니다.

- Practice: 기초 문법(반응형 변수, computed, watch, lifecycle hook 등) 실습과 Pinia 디버깅 연습이 모여 있는 화면
- Weather Mockup: 정적 마크업으로만 작성한 초기 날씨 화면 (아직 컴포넌트 분리도, 상태 관리도 없는 출발점)
- Weather Component: 위 Mockup을 Props, Emits, Slot으로 쪼갠 화면
- Weather Router: Vue Router로 페이지를 분리하고, 그 위에 Pinia store, Axios, Element Plus를 순서대로 이어 붙인, 이 프로젝트에서 가장 완성도 높은 화면

Weather Component, Weather Router는 원래 단원별로 따로 실습했던 화면이지만, "하나의 날씨 앱이 배운 개념만큼 점점 발전해 가는 과정"으로 보고 Weather Router 화면 위에 계속 새 개념을 얹었습니다. 그래서 Weather Router 대시보드는 더 이상 Mock 데이터가 아니라 실제 API에서 받아온 날씨 데이터를 보여줍니다.

Weather Router 화면 안에서는 홈 → 대기질 리포트 → 소개 순서의 내비게이션 바로 하위 페이지를 이동합니다.

- `/` : 도시별 날씨 카드 대시보드
- `/weather/:cityId` : 도시 상세 정보 (기온, 최고/최저, 일몰 시각)
- `/tips` : 실시간 대기질 리포트
- `/about` : 서비스 소개

## 단원별 이해와 Customization

### 1일차 Props, Emits, Slot

**배운 개념**: Vue 컴포넌트 사이의 데이터 흐름은 "Props Down, Events Up" 한 방향으로만 흘러야 예측 가능하고 디버깅하기 쉽습니다. 부모는 `props`로 자식에게 값을 내려주고, 자식은 값을 직접 고치는 대신 `emit`으로 이벤트만 위로 쏘아 올려서 부모가 상태를 바꾸게 합니다. `Slot`은 레이아웃(카드 모양, 테두리 등)만 담당하는 컴포넌트가 내용물은 몰라도 되게 해주는 장치입니다.

`WeatherMockup.vue` 하나로 작성했던 날씨 화면을 이 원칙에 따라 아래 네 개 컴포넌트로 분리했습니다.

- `WeatherParent.vue`: 도시 목록 상태와 검색어 상태를 들고 있는 상위 컴포넌트. 실제 상태(state)는 여기 한 군데에만 있고, 나머지는 그 값을 props로 받아 화면에 그리기만 합니다.
- `BaseDashboardCard.vue`: 카드 형태의 레이아웃만 담당하는 Slot 컴포넌트. 안에 무엇이 들어올지 전혀 몰라도 되게 만들어서, 검색창이든 카드 목록이든 똑같이 감쌀 수 있습니다.
- `SearchBar.vue`: 검색어 입력 UI. 입력값을 자기 마음대로 저장하지 않고 `update-query` 이벤트로 상위에 값을 전달해 "부모가 진짜 데이터를 갖는다"는 원칙을 지켰습니다.
- `WeatherCard.vue`: 도시 하나의 날씨 카드 UI. 클릭도 직접 처리하지 않고 `select-card` / `click-detail` 이벤트만 올려보내고, 실제 화면 전환이나 상태 변경은 부모(또는 상위 화면)가 결정합니다.

개인 커스터마이징으로 다음을 추가했습니다.

- `computed`를 이용한 도시 이름 검색어 필터링 기능(`filteredWeatherList`) — 원본 목록은 그대로 두고, 검색어가 바뀔 때마다 자동으로 다시 계산되는 파생 값으로 처리했습니다.
- 카드를 애플 날씨 앱 스타일의 그라디언트 카드로 재디자인(날씨 상태별 배경색, 최고/최저 기온 표시, 상세보기 버튼 위치 조정)

### 2일차 Vue Router

**배운 개념**: Vue Router는 페이지를 새로고침하지 않고도 URL만 바꿔서 다른 화면을 보여주는 SPA(Single Page Application) 방식의 라우팅입니다. `route.params`로 URL 조각(도시 ID 등)을 읽어 화면을 구성할 수 있고, 라우트별로 컴포넌트를 지연 로딩(`() => import(...)`)하면 처음 접속할 때 필요한 코드만 내려받아 초기 로딩이 빨라집니다.

`src/router/index.js`에 아래 라우트를 구성했습니다.

- `/` : `WeatherHomeView.vue` (날씨 대시보드, 지연 로딩)
- `/weather/:cityId` : `WeatherDetailView.vue` (도시별 상세 정보, 지연 로딩)
- `/about` : `WeatherAboutView.vue` (서비스 소개, 지연 로딩)
- `/tips` : `TipsView.vue` (개인 추가 페이지, 지연 로딩)
- `/:pathMatch(.*)*` : `NotFoundView.vue` (Catch-all Route, 지연 로딩)

`WeatherHomeView.vue`에서는 카드의 상세보기 버튼을 눌렀을 때 `window.alert()` 대신 `router.push('/weather/' + cityId)`로 Programmatic Navigation을 적용했습니다. `WeatherDetailView.vue`는 `route.params.cityId`로 도시 정보를 찾아 보여주는데, 홈 화면을 거치지 않고 이 주소로 바로 들어오는 경우(새로고침, 직접 URL 입력)를 대비해 `onMounted`에서 store가 비어 있으면 먼저 데이터를 받아온 뒤 도시를 찾도록 처리했습니다 — 라우팅만으로는 데이터가 자동으로 채워지지 않는다는 점을 고려한 부분입니다.

개인 커스터마이징으로 다음을 추가했습니다.

- `/tips` 페이지(`TipsView.vue`): 미세먼지, 오존, 이산화질소 등 오염물질 농도를 실시간으로 보여주는 대기질 리포트. Navigation Bar의 링크가 아니라 버튼 클릭 시 `router.push('/tips')`를 호출하는 Programmatic Navigation 방식으로 연결했습니다.
- `App.vue`의 Navigation Bar 옆에 온도 단위 전환 버튼(아래 3일차 항목) 배치
- Navigation Bar 순서를 홈 → 대기질 리포트 → 소개로 배치

### 3일차 Pinia (상태 관리)

**배운 개념**: 여러 화면이 같은 데이터를 함께 봐야 할 때, 그 데이터를 각 컴포넌트에 따로 두면 서로 어긋나기 쉽습니다. Pinia는 이런 "여러 화면이 공유하는 상태"를 한 군데(store)에 모아두고, 모든 컴포넌트가 같은 원본을 구독하게 해줍니다. 이 프로젝트는 setup 스타일 store(`defineStore('id', () => {...return {...}})`)를 썼는데, 여기서 중요한 규칙은 store 함수의 `return`에 포함된 것만 컴포넌트에서 쓸 수 있다는 점입니다. `return`에 빠뜨리면 컴포넌트에서 `undefined`가 되어 "함수가 아니다" 같은 에러가 나는데, 실제로 이 프로젝트에서도 대기질/일출일몰 기능을 추가하다가 이 실수로 두 번 디버깅한 경험이 있습니다.

`src/stores` 폴더에 아래 store를 작성했습니다.

- `counter.js`: 기본 스캐폴딩에 포함된 카운터 store (`count`, `doubleCount`, `increment`)
- `cart.js`: Devtools 디버깅 연습용으로 만든 장바구니 store. `totalPrice` 계산 로직을 직접 살펴보고 고쳐보는 연습에 사용했습니다.
- `configStore.js`: 날씨 단위(섭씨/화씨) 설정을 앱 전체가 공유하도록 만든 store. `state.unit`, `getter.unitSymbol`, `action.toggleUnit`으로 구성했습니다. 온도 하나를 여러 화면(카드, 상세 페이지)이 똑같은 기준으로 보여줘야 해서 지역 상태가 아니라 전역 store로 뺐습니다.
- `weatherStore.js`: Weather Router 대시보드가 보여줄 4개 도시의 실제 날씨 데이터를 담당하는 store. `action.fetchAllCities()`가 OpenWeatherMap Current Weather API를 도시별로 병렬 요청해서 `state.cities`에 담고, `action.findCityById(cityId)`로 상세 페이지에서 재사용합니다. `action.fetchAirQuality()`는 OpenWeatherMap Air Pollution API로 실시간 대기질을, `action.fetchSunTimes()`는 Sunrise-Sunset API(인증키 불필요)로 일출/일몰 시각을 가져옵니다. `WeatherHomeView.vue`와 `WeatherDetailView.vue`가 이 store 하나를 함께 사용해서 같은 도시 데이터를 중복 요청하지 않는 게 핵심입니다.

개인 커스터마이징으로 다음을 추가했습니다.

- `UnitToggler.vue`: `configStore`를 이용해 단위를 전환하는 컴포넌트. 상태는 store에만 있고, 이 컴포넌트는 그 값을 보여주고 바꾸는 역할만 합니다. `App.vue`의 Navigation Bar 옆에 배치했으며, Element Plus의 `el-switch`로 구현했습니다.
- `WeatherCard.vue`(Weather Router용)와 `WeatherDetailView.vue`에 `configStore.unit`에 따라 섭씨/화씨를 변환해서 보여주는 `computed`를 추가했습니다. 원본 데이터는 항상 섭씨로 유지하고, 화면에 보여줄 때만 변환하도록 분리해서 "저장하는 값"과 "보여주는 값"을 구분했습니다.
- `weatherStore.js`: Mock 데이터로 시작했던 날씨 대시보드에 실제 API 데이터를 연결한 store입니다. 로딩 상태(`state.loading`)와 오류 상태(`state.errorMessage`)도 함께 관리해서 화면에서 로딩/실패 상태를 보여줄 수 있게 했습니다.
- `StoreCounter.vue`, `CartDebug.vue`: Practice 탭에 배치한 Pinia 연습용 컴포넌트

### 4일차 Axios / UI 라이브러리 / 배포

**배운 개념 (Axios)**: 네트워크 요청은 응답이 오기까지 시간이 걸리는 비동기(asynchronous) 작업입니다. `async/await`를 쓰면 이 기다림을 마치 순서대로 실행되는 코드처럼 읽히게 써줄 수 있고, 여러 요청을 동시에 보내야 할 때는 `Promise.all`로 병렬 처리해서 가장 느린 하나만 기다리면 됩니다. `try/catch/finally`로 성공·실패·종료(로딩 해제) 세 경우를 항상 구분해서 처리하는 것도 이 단원에서 배운 패턴입니다.

axios는 프로젝트 생성 시점부터 의존성에 포함되어 있어 별도 설치 없이 사용했습니다. Hands on 과제(OpenWeatherMap 실제 데이터 연동, 기타 외부 API 연동)는 별도의 데모 화면으로 만들지 않고, `weatherStore.js`를 통해 Weather Router 대시보드 자체에 적용했습니다.

- `axios.get('https://api.openweathermap.org/data/2.5/weather', { params: { lat, lon, appid, units: 'metric', lang: 'kr' } })`로 4개 도시(서울, 대전, 강릉, 대구)의 실제 날씨를 `Promise.all`로 병렬 요청하고, 응답의 `weather[0].main` 값을 기존 카드 디자인이 쓰는 한글 상태값(맑음/구름/뇌우/눈/비)으로 변환해서 반영했습니다.
- `axios.get('https://api.openweathermap.org/data/2.5/air_pollution', ...)`로 SKALA 판교 캠퍼스 좌표 기준 실시간 대기질 정보를 요청해 `/tips` 페이지에서 보여줍니다.
- `axios.get('https://api.sunrise-sunset.org/json', ...)`로 인증키가 필요 없는 Sunrise-Sunset API에서 일출/일몰 시각을 받아와 도시 상세 페이지(`WeatherDetailView.vue`)에 표시합니다(OpenWeatherMap 외의 기타 외부 API 요구사항 충족).
- 각 요청은 시작/파라미터/응답 성공·실패/종료 시점마다 `console.log`를 남겨서 요청의 생명주기를 콘솔에서 추적할 수 있도록 했습니다.

**배운 개념 (UI 라이브러리)**: 라이브러리를 쓸 때는 전역 등록 시점이 중요합니다. Vue 앱은 `app.mount()`가 호출되는 순간 첫 렌더링을 시작하므로, 플러그인(`app.use(...)`)은 반드시 `mount()` 이전에 등록해야 컴포넌트들이 그 플러그인을 인식한 채로 처음부터 그려집니다. `main.js`에서 `app.use(ElementPlus)`를 `app.mount('#app')` 이전에 두는 이유입니다.

Weather Router 대시보드의 주요 UI를 Element Plus 컴포넌트로 교체했습니다.

- `BaseDashboardCard.vue`: `<el-card>`
- `SearchBar.vue`: `<el-input v-model clearable>`
- `WeatherCard.vue`: 상세보기 버튼은 `<el-button circle size="small">`, 폭염/한파/쾌적 배지는 `<el-tag effect="dark">`
- `UnitToggler.vue`: `<el-switch>` (문자열 단위 값을 boolean으로 변환하는 writable computed로 연결)
- `WeatherDetailView.vue`: 로딩 상태는 `v-loading` 디렉티브, 오류 메시지는 `<el-alert type="error">`, 상세 정보는 `<el-descriptions>`, 돌아가기 버튼은 `<el-button type="primary">`
- `TipsView.vue`: 오염물질별 농도를 `<el-progress>`로, 종합 등급을 등급에 따라 색이 바뀌는 `<el-tag>`로 표시
- `WeatherHomeView.vue`: 검색 결과가 없을 때 `<el-empty>`로 안내

전체 폰트 톤을 맞추기 위해 `main.css`에서 `--el-font-family` 변수를 body 폰트 스택과 동일하게 재정의했습니다.

**배운 개념 (Build & Deployment)**: `npm run build`는 개발 중 실시간으로 변환되던 코드를 미리 한 번에 압축·번들링해서 순수 정적 파일(HTML/CSS/JS)로 만드는 과정입니다. 이 프로젝트는 Vue Router를 History 모드(`createWebHistory`)로 쓰고 있어서, 상세 페이지 주소로 직접 접속하거나 새로고침하면 서버가 그 경로의 실제 파일을 찾지 못해 404가 날 수 있습니다. 그래서 정적 호스팅 서비스에 배포할 때는 모든 경로 요청을 `index.html`로 되돌려주는 rewrite/fallback 설정이 반드시 필요하다는 점까지 확인했습니다.

### 개인 커스터마이징 / 날씨별 배경 영상 (애플 날씨 앱 스타일)

`WeatherCard.vue`에 날씨 상태별 배경 영상을 추가했습니다. `src/assets/weathervideo/` 폴더의 영상 파일(맑음-낮/밤, 구름, 비, 눈)을 `city.status`와 `city.isNight` 값에 따라 매핑해 `<video autoplay muted loop playsinline>`로 재생하고, 그 위에 어두운 그라디언트 오버레이를 깔아 텍스트 가독성을 확보했습니다. 매핑에 없는 날씨(뇌우)는 기존 그라디언트 배경이 그대로 표시됩니다. 비 오는 날씨는 `video.playbackRate`를 조정해 영상 재생 속도를 더 느리게 지정했습니다.

## 폴더 구조 요약

```
src/
  assets/
    weathervideo/      날씨별 배경 영상 (맑음/구름/비/눈, 낮/밤)
  components/
    exercise/          Weather Router에서 사용하는 컴포넌트 (Card, SearchBar, UnitToggler 등)
    practices/         단원별 기초 문법 실습 컴포넌트
      basic/            Weather Component 실습 포함
      library/          Pinia 연습용 컴포넌트
  router/
    index.js           라우트 정의
  stores/
    counter.js         기본 카운터 store
    cart.js            디버깅 연습용 장바구니 store
    configStore.js     날씨 단위 설정 store
    weatherStore.js    실제 날씨/대기질/일출일몰 데이터 store (OpenWeatherMap, Sunrise-Sunset)
  views/
    WeatherHomeView.vue
    WeatherDetailView.vue
    WeatherAboutView.vue
    TipsView.vue
    NotFoundView.vue
  App.vue
  main.js
```
