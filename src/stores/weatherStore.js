import { ref } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

// 대시보드에 보여줄 4개 도시의 좌표 (id는 기존 라우트/카드와 그대로 호환되도록 유지)
const CITY_LIST = [
  { id: 'city_01', name: '서울', lat: 37.5665, lon: 126.978 },
  { id: 'city_02', name: '대전', lat: 36.3504, lon: 127.3845 },
  { id: 'city_03', name: '강릉', lat: 37.7519, lon: 128.8761 },
  { id: 'city_04', name: '대구', lat: 35.8714, lon: 128.6014 },
]

// OpenWeatherMap의 영문 날씨 대분류(weather[0].main)를
// WeatherCard의 배경 그라디언트 클래스(:class="`status-${city.status}`")에서
// 쓰는 한글 상태값으로 변환한다
const STATUS_MAP = {
  Clear: '맑음',
  Clouds: '구름',
  Thunderstorm: '뇌우',
  Snow: '눈',
  Rain: '비',
  Drizzle: '비',
}
const mapStatus = (main) => STATUS_MAP[main] || '구름'

// 날씨 대시보드용 store
// WeatherHomeView(목록)와 WeatherDetailView(상세)가 이 store 하나를 공유해서
// 같은 실제 날씨 데이터를 중복 요청 없이 나눠 쓴다
export const useWeatherStore = defineStore('weather', () => {
  const cities = ref([])
  const loading = ref(false)
  const errorMessage = ref('')

  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

  // OpenWeatherMap Current Weather API로 4개 도시의 실제 날씨를 한 번에 요청
  const fetchAllCities = async () => {
    console.log('[weatherStore] 전체 도시 날씨 요청 시작')
    loading.value = true
    errorMessage.value = ''
    try {
      const responses = await Promise.all(
        CITY_LIST.map((city) =>
          axios.get('https://api.openweathermap.org/data/2.5/weather', {
            params: {
              lat: city.lat,
              lon: city.lon,
              appid: apiKey,
              units: 'metric',
              lang: 'kr',
            },
          }),
        ),
      )

      cities.value = responses.map((response, index) => {
        const cityInfo = CITY_LIST[index]
        const data = response.data
        console.log(`[weatherStore] ${cityInfo.name} 응답:`, data)
        const temp = Math.round(data.main.temp)
        return {
          id: cityInfo.id,
          name: cityInfo.name,
          temp,
          status: mapStatus(data.weather[0].main),
          // 아이콘 코드 끝이 'n'이면 밤, 'd'면 낮 (OpenWeatherMap 응답 규칙)
          isNight: data.weather[0].icon.endsWith('n'),
          // [참고] 이 API의 temp_max/temp_min은 한 지점의 순간 관측값이라 현재기온과 거의 같게 나온다.
          // 그래서 실제 값 대신, 현재기온 기준으로 최고/최저기온을 임의 계산해서 사용한다.
          h: temp + Math.round(Math.random() * 1 + 2), // 현재기온 +2 ~ +3
          l: temp - 8, // 현재기온 -8
        }
      })
      console.log('[weatherStore] 전체 도시 날씨 반영 완료:', cities.value)
    } catch (err) {
      console.error('[weatherStore] 요청 실패:', err)
      errorMessage.value =
        '날씨 정보를 가져오지 못했습니다. API Key와 네트워크 상태를 확인해 주세요.'
    } finally {
      loading.value = false
    }
  }

  // cityId로 이미 불러와 둔 도시 데이터를 찾는다 (상세 페이지에서 사용)
  const findCityById = (cityId) => cities.value.find((c) => c.id === cityId) || null

  // 실시간 대기질 정보 (미세먼지 리포트용)
  const airQuality = ref(null)

  // OpenWeatherMap Air Pollution API로 실시간 대기질 정보를 요청
  const fetchAirQuality = async (lat, lon) => {
    console.log('[weatherStore] 대기질 정보 요청 시작')
    try {
      const response = await axios.get('https://api.openweathermap.org/data/2.5/air_pollution', {
        params: { lat, lon, appid: apiKey },
      })
      const data = response.data.list[0]
      airQuality.value = {
        aqi: data.main.aqi,
        components: data.components,
      }
      console.log('[weatherStore] 대기질 정보 반영:', airQuality.value)
    } catch (err) {
      console.error('[weatherStore] 대기질 정보 요청 실패:', err)
    }
  }
  const sunTimes = ref(null)

  const fetchSunTimes = async (lat, lon) => {
    try {
      const response = await axios.get('https://api.sunrise-sunset.org/json', {
        params: { lat, lng: lon, date: 'today', formatted: 0 },
      })
      sunTimes.value = {
        sunrise: response.data.results.sunrise,
        sunset: response.data.results.sunset,
      }
    } catch (err) {
      console.error('[weatherStore] 일출/일몰 요청 실패:', err)
    }
  }
  return {
    cities,
    loading,
    errorMessage,
    fetchAllCities,
    findCityById,
    airQuality,
    fetchAirQuality,
    sunTimes,
    fetchSunTimes,
  }
})
