# 🌤️ skala-vue

> 네 도시의 실시간 날씨와 대기질을 보여 주는 Vue 3 날씨 대시보드


## 🌟 Highlights

- 서울, 대전, 강릉, 대구의 실제 날씨를 한 화면에서 봅니다
- 날씨와 낮밤에 따라 카드의 배경 영상이 바뀝니다
- 도시를 검색하고, 섭씨와 화씨를 한 번에 바꿉니다
- 대기질 리포트와 도시별 일출, 일몰 시각을 제공합니다
- 정적 화면에서 완성된 앱까지, 배운 순서대로 화면이 남아 있습니다


## ℹ️ Overview

SKALA Vue.js 4일 실습을 날씨 앱 하나에 차례로 이어 붙인 학습 프로젝트입니다. Props, Emits, Slot으로 화면을 나누고, Vue Router로 페이지를 분리하고, Pinia로 상태를 모은 뒤, Axios로 실제 API를 연결했습니다. 단원마다 무엇을 배웠고 왜 그렇게 구현했는지는 [학습 기록](docs/learning-notes.md)에 정리했습니다.

### 🧱 Built With

- Vue 3, Vue Router, Pinia, Axios, Element Plus, Vite 8
- [OpenWeatherMap API](https://openweathermap.org/api): 날씨, 대기질
- [Sunrise-Sunset API](https://sunrise-sunset.org/api): 일출, 일몰

### 🗂️ Project Structure

- `src/views/`: 대시보드, 도시 상세, 대기질 리포트, 소개 화면
- `src/stores/`: 날씨 데이터와 온도 단위 상태
- `src/components/exercise/`: 대시보드 컴포넌트
- `src/components/practices/`: 단원별 문법 실습
- `src/router/`: 페이지 경로

### ✍️ Authors

- 신지호 ([@jihosheesh](https://github.com/jihosheesh))


## 🚀 Usage

위쪽 탭의 순서가 학습 순서입니다. 완성된 앱은 **Weather Router** 탭에서 볼 수 있습니다.

| 경로 | 화면 |
|---|---|
| `/` | 도시별 날씨 카드 |
| `/weather/:cityId` | 도시 상세 (기온, 최고와 최저, 일몰) |
| `/tips` | 실시간 대기질 리포트 |
| `/about` | 서비스 소개 |


## ⬇️ Installation

Node.js 22.18 이상(또는 24.12 이상)과 OpenWeatherMap API 키가 필요합니다.

```bash
git clone https://github.com/jihosheesh/skala-vue.git
cd skala-vue
npm install
```

프로젝트 폴더에 `.env.local` 파일을 만들고 키를 넣습니다. 이 파일은 Git에 올라가지 않습니다.

```text
VITE_OPENWEATHER_API_KEY=발급받은_키
```

```bash
npm run dev
```

브라우저에서 http://localhost:5173 을 엽니다.


## 💭 Feedback and Contributing

버그 제보와 제안은 [Issues](https://github.com/jihosheesh/skala-vue/issues)로 남겨 주세요.


## 📖 Further reading

- [단원별 학습 기록](docs/learning-notes.md)
