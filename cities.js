/* 도시별 24시간 루트 데이터 — 한/영 이중 언어
 * 번역이 필요한 필드는 { ko, en } 쌍으로 저장한다 (app.js의 t() 헬퍼가 읽는다).
 * name/kr(장소의 실제 이름)은 언어와 무관하게 항상 그대로 보여준다 —
 * 많은 여행 서비스들이 로마자 표기 + 현지 스크립트를 함께 쓰는 것과 같은 이유.
 *
 * city:
 *   name/kr      : 도시의 영문/현지 표기 (고정)
 *   country      : { ko, en }
 *   routes[]:
 *     label/hint   : 칩 타이틀 / 타이틀카드에 쓰는 부제, { ko, en }
 *     tagline      : 타이틀카드 한 줄, { ko, en }
 *     stops[]:
 *       name/kr    : 장소의 영문/현지 표기 (고정)
 *       desc/tip   : { ko, en }
 *       tags       : { ko:[...], en:[...] }
 */
const CITIES = [
  {
    id: 'seoul',
    name: 'Seoul',
    kr: '서울',
    country: { ko: '대한민국', en: 'South Korea' },
    routes: [
      {
        id: 'indoor-date',
        label: { ko: '실내 데이트', en: 'Indoor Date' },
        hint: { ko: '비 오는 날엔', en: 'For rainy days' },
        tagline: { ko: '비가 오면 오히려 완벽해지는 하루', en: 'A day that gets better in the rain' },
        stops: [
          {
            h: 10.5, name: 'Seongsu Brunch', kr: '성수동 브런치 카페', lat: 37.5445, lng: 127.0557, category: 'coffee',
            desc: {
              ko: '비 오는 날 창문에 물방울이 흐르는 걸 보면서 먹는 브런치. 성수동 골목엔 옛 공장을 개조한 층고 높은 카페가 많아서, 빗소리가 실내에 더 크게 울린다. 오전 느지막이 만나 커피 두 잔으로 하루를 시작하는 게 이 코스의 시작.',
              en: 'Brunch while watching raindrops slide down the window. Seongsu’s back streets are full of high-ceilinged cafés built into old factories, so the rain sounds louder indoors than out. A late morning start with two cups of coffee — that’s how this route begins.'
            },
            tags: { ko: ['브런치', '빗소리', '층고 높은 공간'], en: ['Brunch', 'Rain on the window', 'High ceilings'] },
            tip: { ko: '창가 자리는 오픈 직후가 가장 잘 남아있다', en: 'Window seats go fast right after opening' }
          },
          {
            h: 13.0, name: 'Daelim Museum', kr: '대림미술관', lat: 37.5766, lng: 126.9713, category: 'museum',
            desc: {
              ko: '통의동 골목 안 작은 미술관. 사진과 라이프스타일 위주 전시라 부담 없이 둘러볼 수 있고, 규모가 크지 않아 우산을 접고 들어가 한 시간이면 충분히 돈다. 나오면 바로 옆 갤러리 카페에서 잠깐 더 앉아 있어도 된다.',
              en: 'A small museum tucked into a Tongui-dong alley. The photography- and lifestyle-focused shows are easy to take in, and the space is compact enough to see in an hour, umbrella folded at the door. Linger a bit longer at the gallery café next door on your way out.'
            },
            tags: { ko: ['사진 전시', '소규모 미술관', '실내 데이트'], en: ['Photography shows', 'Small museum', 'Indoor date'] },
            tip: { ko: '경복궁역 3번 출구 — 평일 오후가 가장 한산하다', en: 'Exit 3, Gyeongbokgung Station — quietest on weekday afternoons' }
          },
          {
            h: 15.5, name: 'Bookstore Cafe', kr: '대형 서점 카페', lat: 37.5709, lng: 126.9784, category: 'coffee',
            desc: {
              ko: '비 오는 오후엔 책 구경만큼 시간 잘 가는 게 없다. 나란히 앉아 각자 고른 책을 읽다가, 마음에 드는 구절이 있으면 소리 내어 읽어주는 것도 이 코스의 소소한 규칙. 서점 안 카페는 우산 든 사람들로 은근히 붐빈다.',
              en: 'Nothing makes a rainy afternoon disappear faster than browsing books side by side. Read a line out loud if it catches you — that’s the quiet rule of this stop. The café inside gets surprisingly busy with people carrying dripping umbrellas.'
            },
            tags: { ko: ['서점', '독서', '따뜻한 실내'], en: ['Bookstore', 'Reading', 'Warm indoors'] },
            tip: { ko: '광화문 교보문고 지하 — 우산 보관함이 입구에 있다', en: 'Kyobo Book Centre, Gwanghwamun basement — umbrella lockers at the entrance' }
          },
          {
            h: 18.5, name: 'Ikseon-dong Dinner', kr: '익선동 한옥 레스토랑', lat: 37.573, lng: 126.991, category: 'meal',
            desc: {
              ko: '좁은 한옥 골목을 우산 쓰고 걷다 보면 처마 밑으로 빗물이 줄줄이 떨어진다. 백 년 넘은 한옥을 개조한 레스토랑에 들어가면 마당이 보이는 자리가 제일 좋다. 지붕에 떨어지는 빗소리를 배경음악 삼아 저녁을 먹는다.',
              en: 'Walk the narrow hanok alleys under an umbrella and rain runs off the eaves in steady lines. Inside a restaurant built into a century-old hanok, ask for the seat facing the courtyard. Dinner with rain drumming on the roof tiles as the only soundtrack.'
            },
            tags: { ko: ['한옥 다이닝', '처마 밑 빗소리', '골목'], en: ['Hanok dining', 'Rain on the eaves', 'Back alley'] },
            tip: { ko: '종로3가역 4번 출구 — 예약 없인 대기가 길다', en: 'Exit 4, Jongno 3-ga Station — long waits without a reservation' }
          },
          {
            h: 21.0, name: 'Euljiro Wine Bar', kr: '을지로 지하 와인바', lat: 37.5663, lng: 126.9915, category: 'nightlife',
            desc: {
              ko: '간판 없는 건물, 지하로 내려가는 계단 하나가 전부인 바. 비 오는 밤엔 이런 곳이 더 아늑하게 느껴진다. 노포 사이에 숨어 있어서 찾아가는 과정도 데이트의 일부가 된다.',
              en: 'No sign, just a staircase down into the basement. Places like this feel even cozier on a rainy night. Tucked among decades-old workshops, finding it is half the date.'
            },
            tags: { ko: ['숨은 와인바', '지하 공간', '심야'], en: ['Hidden wine bar', 'Basement space', 'Late night'] },
            tip: { ko: '을지로3가역 — 정확한 위치는 지도앱 리뷰 사진 참고', en: 'Euljiro 3-ga Station — check map-app review photos for the exact spot' }
          }
        ]
      },
      {
        id: 'outdoor-date',
        label: { ko: '야외 데이트', en: 'Outdoor Date' },
        hint: { ko: '맑은 날엔', en: 'For sunny days' },
        tagline: { ko: '그늘 없이, 오래 걸어도 좋은 날', en: 'A day worth spending entirely outdoors' },
        stops: [
          {
            h: 9.0, name: 'Banpo Bike Ride', kr: '반포 한강공원 자전거', lat: 37.5133, lng: 126.9976, category: 'nature',
            desc: {
              ko: '맑은 날 아침의 한강은 아직 사람이 적어서 자전거 도로가 뻥 뚫려 있다. 2인용 자전거를 빌려 잠수교 아래까지 왕복하면 딱 좋은 운동량. 강바람이 아직 선선할 때가 제일 좋다.',
              en: 'On a clear morning the Han River is still empty enough that the bike path feels wide open. Rent a tandem and ride down to Jamsu Bridge and back — just the right amount of exercise. Best while the river breeze is still cool.'
            },
            tags: { ko: ['자전거', '한강', '아침 강바람'], en: ['Cycling', 'Han River', 'Morning breeze'] },
            tip: { ko: '반포한강공원 대여소 — 신분증 필요', en: 'Banpo Hangang Park rental booth — bring ID' }
          },
          {
            h: 11.5, name: 'Namsan Trail', kr: '남산 둘레길', lat: 37.5546, lng: 126.9822, category: 'nature',
            desc: {
              ko: '자전거를 반납하고 남산으로 올라간다. 정상까지 안 가고 둘레길만 걸어도 서울 시내가 나무 사이로 보인다. 경사가 완만해서 손잡고 걷기에 딱 좋은 코스.',
              en: 'Return the bikes and head up Namsan. You don’t need to reach the summit — the circular trail alone shows the city through the trees. Gentle enough to walk hand in hand the whole way.'
            },
            tags: { ko: ['둘레길', '전망', '가벼운 산책'], en: ['Circular trail', 'City views', 'Easy walk'] },
            tip: { ko: '회현역 방향 입구가 오르막이 가장 완만하다', en: 'The Hoehyeon-side entrance has the gentlest incline' }
          },
          {
            h: 14.0, name: 'Seoul Forest Picnic', kr: '서울숲 피크닉', lat: 37.5443, lng: 127.0374, category: 'nature',
            desc: {
              ko: '근처 델리에서 샌드위치와 과일을 포장해 서울숲 잔디밭에 자리를 편다. 사슴방사장을 지나 그늘 없는 넓은 잔디밭까지 걸어가면 사람이 확 준다. 낮잠 자기 딱 좋은 볕.',
              en: 'Grab sandwiches and fruit from a nearby deli and spread out on the lawn at Seoul Forest. Walk past the deer enclosure to the open, shade-free field where the crowds thin out. Prime napping weather.'
            },
            tags: { ko: ['잔디밭', '피크닉', '사슴방사장'], en: ['Lawn picnic', 'Deer enclosure', 'Open field'] },
            tip: { ko: '뚝섬역 8번 출구 — 돗자리는 편의점에서', en: 'Exit 8, Ttukseom Station - pick up a mat at any convenience store' }
          },
          {
            h: 17.5, name: 'Naksan Park Sunset', kr: '낙산공원', lat: 37.5804, lng: 127.0079, category: 'nature',
            desc: {
              ko: '성곽길 따라 오르면 도심이 한눈에 내려다보이는 언덕이 나온다. 해가 낮아지면서 성곽 돌이 주황빛으로 물드는 걸 계단에 앉아 구경한다. 이 코스에서 제일 로맨틱한 순간.',
              en: 'Follow the old fortress wall up the hill for a view over the whole city. Watch the stones turn orange as the sun drops, sitting right on the steps. The most romantic ten minutes of the day.'
            },
            tags: { ko: ['성곽길', '노을', '도심 전망'], en: ['Fortress wall', 'Sunset', 'City view'] },
            tip: { ko: '혜화역 2번 출구 — 해질녘엔 자리 경쟁이 있다', en: 'Exit 2, Hyehwa Station — seats fill up fast at golden hour' }
          },
          {
            h: 20.0, name: 'Jongno Pocha', kr: '종로 포장마차', lat: 37.5701, lng: 126.9919, category: 'nightlife',
            desc: {
              ko: '어두워지면 종로 뒷골목에 포장마차 천막이 하나씩 켜진다. 야외 테이블에 앉아 오뎅 국물과 계란말이로 하루를 마무리한다. 낮 동안 걸은 다리를 쉬게 해주는 시간.',
              en: 'As it gets dark, the tented food stalls of Jongno’s back alleys light up one by one. Sit outside with fish-cake broth and rolled egg to close out the day — a chance to rest your legs after all that walking.'
            },
            tags: { ko: ['포장마차', '야외 테이블', '오뎅 국물'], en: ['Street food tent', 'Outdoor seating', 'Fish-cake broth'] },
            tip: { ko: '종로3가역 일대 — 현금 있으면 편하다', en: 'Around Jongno 3-ga Station — cash makes things easier' }
          }
        ]
      },
      {
        id: 'family',
        label: { ko: '가족 나들이', en: 'Family Outing' },
        hint: { ko: '아이와 함께', en: 'With the kids' },
        tagline: { ko: '어른도, 아이도 지치지 않는 하루', en: 'A pace that works for grown-ups and kids alike' },
        stops: [
          {
            h: 9.5, name: 'Seoul Grand Park Zoo', kr: '서울대공원 동물원', lat: 37.4267, lng: 127.0186, category: 'nature',
            desc: {
              ko: '문 열자마자 들어가야 동물들이 활발하다. 코끼리 열차를 타고 크게 한 바퀴 돈 다음, 아이가 좋아하는 동물 앞에서 오래 머문다. 유모차 대여도 가능해서 짐이 가볍다.',
              en: 'Get there right at opening, when the animals are most active. Ride the elephant train for a full loop, then linger wherever your kid wants to stay longest. Strollers are available to rent, so you can travel light.'
            },
            tags: { ko: ['동물원', '코끼리 열차', '유모차 대여'], en: ['Zoo', 'Elephant train', 'Stroller rental'] },
            tip: { ko: '대공원역 2번 출구 — 주말은 오전 개장 직후가 한산', en: 'Exit 2, Daegongwon Station - quietest right after weekend opening' }
          },
          {
            h: 12.0, name: 'Family Buffet Lunch', kr: '한식 뷔페 점심', lat: 37.427, lng: 127.015, category: 'meal',
            desc: {
              ko: '아이 입맛과 어른 입맛을 동시에 만족시키는 뷔페. 각자 원하는 걸 골라 먹을 수 있어서 메뉴 갖고 실랑이할 일이 없다. 넓은 좌석이라 유모차째로 들어가도 된다.',
              en: 'A buffet keeps both kid and adult appetites happy - everyone picks what they want, no menu negotiations required. Wide seating means strollers can roll right up to the table.'
            },
            tags: { ko: ['한식 뷔페', '키즈 친화', '넉넉한 좌석'], en: ['Korean buffet', 'Kid-friendly', 'Spacious seating'] },
            tip: { ko: '대공원 인근 — 주말 점심은 예약 추천', en: 'Near Seoul Grand Park — book ahead for weekend lunch' }
          },
          {
            h: 14.5, name: "Children's Museum", kr: '국립어린이박물관', lat: 37.4346, lng: 127.0104, category: 'museum',
            desc: {
              ko: '만지고 두드리고 뛰어도 되는 전시. 체험형 코너가 많아서 아이가 스스로 움직이며 노는 동안 어른은 잠깐 벤치에 앉아 쉴 수 있다. 실내라 날씨 걱정도 없다.',
              en: 'An exhibit built for touching, tapping, and running around. Hands-on corners let kids explore on their own while parents get a moment on a bench. All indoors, so weather is never a worry.'
            },
            tags: { ko: ['체험 전시', '실내', '유아 동반'], en: ['Hands-on exhibits', 'Indoors', 'Toddler-friendly'] },
            tip: { ko: '평일보다 주말 오후가 붐빔 — 개관 시간 확인', en: 'Weekend afternoons get busy - check opening hours ahead' }
          },
          {
            h: 17.0, name: 'World Cup Park Walk', kr: '월드컵공원 산책', lat: 37.5714, lng: 126.8973, category: 'nature',
            desc: {
              ko: '노을공원까지 오르는 완만한 언덕. 아이 걸음에 맞춰 천천히 걸어도 해질녘엔 도착한다. 매점에서 아이스크림 하나씩 물고 억새밭 사이를 걷는다.',
              en: 'A gentle climb up to Noeul Park. Even at a toddler’s pace, you’ll get there by sunset. Ice cream from the kiosk, then a walk through the silver grass fields.'
            },
            tags: { ko: ['억새밭', '완만한 언덕', '아이스크림'], en: ['Silver grass fields', 'Gentle slope', 'Ice cream'] },
            tip: { ko: '월드컵경기장역 1번 출구 — 유모차 가능 경사로 있음', en: 'Exit 1, World Cup Stadium Station — stroller ramp available' }
          },
          {
            h: 19.0, name: 'Family Dinner', kr: '가족 외식 (치킨·삼겹살)', lat: 37.5665, lng: 126.8945, category: 'meal',
            desc: {
              ko: '하루 종일 걸은 뒤엔 다 같이 둘러앉아 고기 굽는 게 최고다. 룸이 있는 식당을 고르면 아이가 뛰어다녀도 다른 손님 눈치를 덜 본다. 이걸로 하루 일정 끝.',
              en: 'After a full day on your feet, nothing beats sitting around a table grilling meat together. A private room means the kids can be kids without bothering other diners. And that’s a wrap.'
            },
            tags: { ko: ['가족 외식', '룸 있는 식당', '하루 마무리'], en: ['Family dinner', 'Private room', 'End of the day'] },
            tip: { ko: '아이 동반 룸 있는 식당은 미리 전화로 확인', en: 'Call ahead to confirm a kid-friendly private room' }
          }
        ]
      },
      {
        id: 'friends',
        label: { ko: '친구 모임', en: 'With Friends' },
        hint: { ko: '왁자지껄하게', en: 'Loud, with the crew' },
        tagline: { ko: '혼자였으면 못 갈 곳들만 모아서', en: 'Everything you’d never do alone' },
        stops: [
          {
            h: 11.5, name: 'Yeonnam Lunch Alley', kr: '연남동 맛집 골목', lat: 37.5636, lng: 126.9257, category: 'meal',
            desc: {
              ko: '인원이 많을수록 좋은 게 이 골목이다. 웨이팅 걸어두고 근처 카페에서 커피 마시며 수다 떠는 것도 일정에 포함. 메뉴 여러 개 시켜서 나눠 먹는 게 이 모임의 국룰.',
              en: 'The more people, the better this alley gets. Put your name down and grab coffee nearby while you wait — that’s part of the plan too. Order extra, share everything: house rule.'
            },
            tags: { ko: ['맛집 골목', '웨이팅', '나눠 먹기'], en: ['Restaurant alley', 'Waitlist', 'Family-style sharing'] },
            tip: { ko: '연남동은 평일 점심이 그나마 대기가 짧다', en: 'Weekday lunch has the shortest wait in Yeonnam-dong' }
          },
          {
            h: 14.0, name: 'Yeontral Park', kr: '연트럴파크 스팟 투어', lat: 37.5563, lng: 126.9236, category: 'nature',
            desc: {
              ko: '경의선숲길을 걸으며 사진 찍기 좋은 편집숍과 카페를 순서 없이 들른다. 단체 사진은 늘 육교 위에서. 다음 일정 전까지 시간 때우기 딱 좋다.',
              en: 'Walk the old railway-turned-park, ducking into whichever concept store or café looks good. Group photos always happen on the overpass. Perfect for killing time before the next stop.'
            },
            tags: { ko: ['경의선숲길', '편집숍', '단체 사진'], en: ['Rail-trail park', 'Concept stores', 'Group photos'] },
            tip: { ko: '홍대입구역 3번 출구에서 시작', en: 'Start from Exit 3, Hongik Univ. Station' }
          },
          {
            h: 16.5, name: 'Group Activity', kr: '볼링장 · 방탈출', lat: 37.5563, lng: 126.9238, category: 'nightlife',
            desc: {
              ko: '밥 먹고 사진 찍는 것만으로 부족하면 다 같이 몸을 움직일 차례. 방탈출은 팀을 나눠 경쟁하면 더 재밌고, 볼링장은 그냥 웃고 떠들기 좋다. 인원 맞춰 예약은 필수.',
              en: 'Once lunch and photos aren’t enough, it’s time to move. Escape rooms get competitive once you split into teams; bowling is just for laughing loudly together. Book ahead for your group size.'
            },
            tags: { ko: ['방탈출', '볼링', '단체 예약'], en: ['Escape room', 'Bowling', 'Group booking'] },
            tip: { ko: '6인 이상은 최소 하루 전 예약 권장', en: 'Book at least a day ahead for parties of 6+' }
          },
          {
            h: 19.0, name: 'BBQ Dinner', kr: '고기집 회식', lat: 37.554, lng: 126.921, category: 'meal',
            desc: {
              ko: '활동으로 배고파진 배를 고기로 채운다. 큰 테이블에 다 같이 둘러앉아 굽는 사람 따로, 먹는 사람 따로 역할이 자연스럽게 나뉜다. 잔 부딪히는 소리로 본격적인 밤이 시작된다.',
              en: 'Refuel with meat after all that activity. Everyone gathers around a big table — someone always ends up grilling, someone always ends up eating. Clinking glasses mark the start of the real night.'
            },
            tags: { ko: ['고기집', '큰 테이블', '회식'], en: ['Korean BBQ', 'Big table', 'Group dinner'] },
            tip: { ko: '단체석 있는 곳은 미리 전화로 좌석 확인', en: 'Call ahead to confirm a table for your group size' }
          },
          {
            h: 22.0, name: 'Noraebang', kr: '노래방 2차', lat: 37.5545, lng: 126.9215, category: 'nightlife',
            desc: {
              ko: '마무리는 역시 노래방. 방 하나 잡고 목이 쉴 때까지 부른다. 이 시간쯤 되면 누가 먼저 집에 갈지 눈치 게임이 시작된다.',
              en: 'The night always ends at a noraebang. Rent a room and sing until your voice gives out. This is usually when the quiet game of who-leaves-first begins.'
            },
            tags: { ko: ['노래방', '2차', '밤 마무리'], en: ['Karaoke room', 'Second round', 'Late night'] },
            tip: { ko: '번화가 노래방은 자정 이후 대실료가 오른다', en: 'Rates go up after midnight in busy nightlife areas' }
          }
        ]
      },
      {
        id: 'solo',
        label: { ko: '혼자 여행', en: 'Solo Trip' },
        hint: { ko: '혼자, 내 속도대로', en: 'Just you, your pace' },
        tagline: { ko: '아무도 기다리게 하지 않는 하루', en: 'A day where no one is left waiting' },
        stops: [
          {
            h: 9.0, name: 'Quiet Neighborhood Cafe', kr: '조용한 동네 카페', lat: 37.5786, lng: 126.9698, category: 'coffee',
            desc: {
              ko: '큰 프랜차이즈 말고 동네 골목 카페. 책 한 권과 이어폰만 있으면 두 시간도 순삭이다. 혼자 온 사람이 많아서 눈치 볼 필요가 없다.',
              en: 'Skip the chains for a local back-alley café. A book and a pair of earphones make two hours disappear. Plenty of other solo regulars here — no one’s watching.'
            },
            tags: { ko: ['독립 카페', '혼자만의 시간', '조용한 아침'], en: ['Independent café', 'Alone time', 'Quiet morning'] },
            tip: { ko: '좌석 회전 신경 안 쓰는 카페 위주로', en: 'Look for cafés that don’t rush table turnover' }
          },
          {
            h: 11.5, name: 'Seochon Wander', kr: '서촌 골목 산책', lat: 37.58, lng: 126.969, category: 'nature',
            desc: {
              ko: '목적지 없이 걷는다. 골목이 갈라질 때마다 마음 가는 쪽으로 꺾으면 된다. 지도를 안 보는 게 이 시간의 유일한 규칙.',
              en: 'Walk with no destination. Whichever way feels right when the alley forks — that’s the only rule for this hour. No maps allowed.'
            },
            tags: { ko: ['목적 없는 산책', '골목길', '자유로운 동선'], en: ['Aimless walk', 'Back alleys', 'No map'] },
            tip: { ko: '경복궁역 2번 출구에서 시작해 발길 닿는 대로', en: 'Start at Exit 2, Gyeongbokgung Station and just follow your feet' }
          },
          {
            h: 14.5, name: 'Small Gallery', kr: '소규모 갤러리', lat: 37.577, lng: 126.9715, category: 'museum',
            desc: {
              ko: '사람 없는 평일 낮의 갤러리는 혼자 오기에 가장 좋은 곳이다. 작품 하나 앞에 오래 서 있어도 뭐라 할 사람이 없다. 나만의 속도로 도는 전시.',
              en: 'An empty gallery on a weekday afternoon is the best place to be alone. Stand in front of one piece as long as you like — no one’s waiting on you. Your own pace, start to finish.'
            },
            tags: { ko: ['소규모 전시', '평일 낮', '느린 관람'], en: ['Small exhibitions', 'Weekday quiet', 'Slow viewing'] },
            tip: { ko: '서촌·통의동 일대에 작은 갤러리가 몰려 있다', en: 'Small galleries cluster around Seochon and Tongui-dong' }
          },
          {
            h: 18.0, name: 'Sunset Alone', kr: '전망대에서 혼자 노을', lat: 37.5512, lng: 126.9882, category: 'nature',
            desc: {
              ko: '높은 곳에 올라가 해 지는 걸 처음부터 끝까지 본다. 옆에 누가 없다는 게 오히려 이 순간을 더 온전히 내 것으로 만든다. 사진도 여유롭게, 원하는 만큼.',
              en: 'Climb somewhere high and watch the sun go down, start to finish. Having no one beside you makes the moment feel entirely your own. Take as many photos as you want, at your own pace.'
            },
            tags: { ko: ['일몰 감상', '전망 좋은 곳', '혼자만의 여유'], en: ['Sunset watching', 'Great view', 'Solo time'] },
            tip: { ko: '평일 저녁은 자리 경쟁 없이 편하게 앉을 수 있다', en: 'Weekday evenings mean no competition for a seat' }
          },
          {
            h: 20.5, name: 'Solo Dining Bar', kr: '혼밥 좋은 국숫집·바 좌석', lat: 37.57, lng: 126.985, category: 'meal',
            desc: {
              ko: '바 형태 좌석이 있는 국숫집이나 오마카세는 혼자 앉기에 오히려 더 자연스럽다. 주방장과 짧은 대화를 나누는 것도 이 시간의 즐거움. 하루를 정리하며 천천히 먹는다.',
              en: 'Bar-style seating at a noodle counter or omakase spot is actually easier alone than with company. A short exchange with the chef is part of the fun. A slow meal to close out the day.'
            },
            tags: { ko: ['바 좌석', '혼밥', '하루 마무리'], en: ['Counter seating', 'Solo dining', 'End of day'] },
            tip: { ko: '바 좌석은 웨이팅 없이 바로 앉을 수 있는 경우가 많다', en: 'Bar seats often mean no wait at all' }
          }
        ]
      }
    ]
  },

  {
    id: 'tokyo',
    name: 'Tokyo',
    kr: '도쿄',
    country: { ko: '일본', en: 'Japan' },
    routes: [
      {
        id: 'classic',
        label: { ko: '기본 코스', en: 'Classic Route' },
        hint: { ko: '처음 가는 도쿄, 정석대로', en: 'A first-timer’s essential day' },
        tagline: { ko: '한 블록만 돌면 완전히 다른 도시가 나오는 곳', en: 'Turn one block and it’s an entirely different city' },
        stops: [
          {
            h: 7.0, name: 'Meiji Jingu', kr: '메이지 신궁', lat: 35.6764, lng: 139.6993, category: 'nature',
            desc: {
              ko: '하라주쿠역 바로 옆인데 숲으로 들어가는 순간 소리가 사라진다. 자갈길 밟는 소리만 남는다. 10만 그루를 사람이 심어서 만든 인공 숲인데 100년이 지나니 진짜 숲이 됐다.',
              en: 'Right next to Harajuku Station, yet the moment you step into the forest, the noise disappears — just gravel underfoot. A hundred thousand trees, hand-planted a century ago, have grown into what now feels like a real forest.'
            },
            tags: { ko: ['새벽 산책', '숲길', '무료 입장'], en: ['Early walk', 'Forest path', 'Free entry'] },
            tip: { ko: '일출과 함께 개문 — 아침 7시가 가장 조용하다', en: 'Gates open at sunrise — quietest around 7am' }
          },
          {
            h: 10.0, name: 'Shimokitazawa', kr: '시모키타자와', lat: 35.6613, lng: 139.6683, category: 'shopping',
            desc: {
              ko: '차가 못 들어오는 좁은 골목에 빈티지숍, 중고 레코드가게, 작은 극장이 뒤엉켜 있다. 지도 보지 말고 그냥 골목마다 들어가보는 게 맞는 동네.',
              en: 'Narrow, car-free lanes packed with vintage shops, used record stores, and tiny theaters tangled together. Put the map away and just duck into whatever looks interesting.'
            },
            tags: { ko: ['빈티지', '레코드', '골목'], en: ['Vintage shops', 'Record stores', 'Back alleys'] },
            tip: { ko: '오다큐선 시모키타자와역 — 대부분 11시 오픈', en: 'Shimokitazawa Station, Odakyu Line — most shops open around 11am' }
          },
          {
            h: 12.5, name: 'Tsukiji Outer Market', kr: '츠키지 장외시장', lat: 35.6654, lng: 139.7707, category: 'meal',
            desc: {
              ko: '경매장은 토요스로 옮겨갔지만 장외시장은 그대로다. 계란말이, 성게덮밥, 참치꼬치를 서서 먹는다. 좁은 길에 사람이 꽉 차서 앞사람 따라 흘러가게 된다.',
              en: 'The wholesale auction moved to Toyosu, but the outer market carries on. Eat rolled omelet, sea urchin bowls, and grilled skewers standing up. The lanes are narrow enough that you just flow with the crowd.'
            },
            tags: { ko: ['해산물', '서서 먹기', '아침시장'], en: ['Seafood', 'Eating standing up', 'Morning market'] },
            tip: { ko: '오후 2시면 대부분 닫는다 — 일찍 갈 것', en: 'Most stalls close by 2pm — go early' }
          },
          {
            h: 15.5, name: 'Nakameguro', kr: '나카메구로', lat: 35.6446, lng: 139.6989, category: 'nature',
            desc: {
              ko: '메구로강 양옆으로 벚나무가 4km 이어진다. 벚꽃 철이 아니어도 강변 따라 카페와 작은 서점이 계속 나온다. 물소리 들으면서 걷기 좋은 오후.',
              en: 'Cherry trees line both sides of the Meguro River for 4km. Even outside bloom season, cafés and small bookshops keep appearing along the water. A good afternoon for walking to the sound of the river.'
            },
            tags: { ko: ['강변 산책', '카페', '독립서점'], en: ['Riverside walk', 'Cafés', 'Independent bookshops'] },
            tip: { ko: '히비야선 나카메구로역 — 강 따라 남쪽으로', en: 'Nakameguro Station, Hibiya Line — head south along the river' }
          },
          {
            h: 18.5, name: 'Shibuya Sky', kr: '시부야 스카이', lat: 35.658, lng: 139.7016, category: 'nature',
            desc: {
              ko: '229m 옥상, 유리벽이 없는 야외 전망대. 발밑으로 스크램블 교차로의 사람들이 개미처럼 움직이고, 맑으면 후지산 뒤로 해가 진다. 도쿄가 얼마나 큰지 그때 알게 된다.',
              en: 'A 229m rooftop with no glass walls in the way. Below, the crowds at Shibuya Crossing move like ants, and on a clear evening the sun sets behind Mt. Fuji. This is where Tokyo’s scale finally sinks in.'
            },
            tags: { ko: ['옥상 전망대', '일몰', '360도'], en: ['Open-air rooftop', 'Sunset', '360° view'] },
            tip: { ko: '일몰 30분 전 시간대는 미리 예약 — 항상 매진', en: 'Book ahead for the 30 minutes before sunset — always sells out' }
          },
          {
            h: 22.0, name: 'Golden Gai', kr: '골든가이', lat: 35.6938, lng: 139.7036, category: 'nightlife',
            desc: {
              ko: '신주쿠 한복판에 남은 전후 목조 건물. 200개 넘는 바가 있는데 대부분 좌석이 6개다. 문 열고 들어가면 주인이랑 눈이 마주치고, 그때부터 대화가 시작된다.',
              en: 'A pocket of postwar wooden buildings still standing in the middle of Shinjuku. Over 200 bars, most seating no more than six. Open the door, catch the owner’s eye, and the conversation starts from there.'
            },
            tags: { ko: ['미니 바', '전후 건물', '심야'], en: ['Tiny bars', 'Postwar buildings', 'Late night'] },
            tip: { ko: '가게마다 커버차지 있음 — 문 앞 안내판 확인', en: 'Most bars charge a cover — check the sign by the door' }
          }
        ]
      }
    ]
  },

  {
    id: 'toronto',
    name: 'Toronto',
    kr: '토론토',
    country: { ko: '캐나다', en: 'Canada' },
    routes: [
      {
        id: 'classic',
        label: { ko: '기본 코스', en: 'Classic Route' },
        hint: { ko: '처음 가는 토론토, 정석대로', en: 'A first-timer’s essential day' },
        tagline: { ko: '호수와 스카이라인 사이, 걷기 좋은 도시', en: 'A walkable city caught between the lake and the skyline' },
        stops: [
          {
            h: 8.0, name: 'Kensington Market', kr: '켄싱턴 마켓', lat: 43.6547, lng: -79.4005, category: 'shopping',
            desc: {
              ko: '좁은 골목에 빈티지숍과 로컬 카페가 다닥다닥 붙어있는 동네. 차 없는 거리라 이른 아침엔 배달 트럭과 커피 볶는 냄새만 오간다. 벽화 골목을 따라 걷다 마음에 드는 카페에 들어가면 된다.',
              en: 'Narrow streets packed with vintage shops and local cafés, shoulder to shoulder. It’s a car-free zone, so early mornings only bring delivery trucks and the smell of roasting coffee. Follow the mural-covered alleys until a café pulls you in.'
            },
            tags: { ko: ['빈티지숍', '벽화 골목', '로컬 카페'], en: ['Vintage shops', 'Mural alleys', 'Local cafés'] },
            tip: { ko: '스파디나역에서 도보 10분 — 일요일은 차 없는 거리 행사', en: '10-minute walk from Spadina Station — car-free Sundays' }
          },
          {
            h: 10.5, name: 'Distillery District', kr: '디스틸러리 디스트릭트', lat: 43.6503, lng: -79.3596, category: 'shopping',
            desc: {
              ko: '19세기 위스키 양조장을 그대로 보존한 자갈길 구역. 빨간 벽돌 창고 안에 갤러리와 초콜릿 공방이 들어서 있고, 차가 다니지 않아 걷기 전용 구역이다. 아침 햇살이 벽돌에 낮게 걸릴 때가 가장 예쁘다.',
              en: 'A cobblestone quarter built from a preserved 19th-century whisky distillery. Red-brick warehouses now hold galleries and chocolate workshops, and the whole area is pedestrian-only. Best when the morning light sits low on the brick.'
            },
            tags: { ko: ['양조장 개조', '자갈길', '갤러리'], en: ['Converted distillery', 'Cobblestones', 'Galleries'] },
            tip: { ko: '스트리트카 504번 — 도보로 접근하는 게 가장 편하다', en: 'Streetcar 504 — easiest reached on foot' }
          },
          {
            h: 13.0, name: 'St. Lawrence Market', kr: '세인트 로렌스 마켓', lat: 43.6487, lng: -79.3716, category: 'meal',
            desc: {
              ko: '200년 넘은 실내 시장. 페메일 베이컨 샌드위치 한 줄이 명물이라 점심시간엔 줄이 길다. 2층 회랑에서 아래층 노점을 내려다보며 먹을 자리를 찾는 것도 재미.',
              en: 'A 200-year-old indoor market. The peameal bacon sandwich is the signature order, and the line proves it at lunchtime. Find a spot on the upper gallery and watch the stalls below while you decide where to eat.'
            },
            tags: { ko: ['실내 시장', '베이컨 샌드위치', '노포'], en: ['Indoor market', 'Peameal bacon', 'Old institution'] },
            tip: { ko: '화요일부터 토요일 운영 — 월요일은 휴무', en: 'Open Tuesday–Saturday — closed Mondays' }
          },
          {
            h: 16.0, name: 'Toronto Islands', kr: '토론토 아일랜드', lat: 43.6205, lng: -79.3789, category: 'nature',
            desc: {
              ko: '페리로 15분이면 도심 소음이 완전히 사라진다. 자전거를 빌려 섬을 한 바퀴 돌면 반대편에서 다운타운 스카이라인이 물 위로 통째로 보인다. 여름엔 작은 해변에서 발도 담글 수 있다.',
              en: 'A 15-minute ferry ride is enough to leave the city noise behind entirely. Rent a bike and circle the islands — the far side gives you the whole downtown skyline sitting on the water. In summer, wade into the small beaches.'
            },
            tags: { ko: ['페리', '자전거', '스카이라인 조망'], en: ['Ferry ride', 'Cycling', 'Skyline views'] },
            tip: { ko: '페리 선착장은 유니언역에서 도보 15분', en: '15-minute walk from Union Station to the ferry terminal' }
          },
          {
            h: 19.0, name: 'Harbourfront Sunset', kr: '하버프론트', lat: 43.6426, lng: -79.3871, category: 'nature',
            desc: {
              ko: 'CN타워 아래 호숫가 산책로. 해가 지면 타워 첨탑에 조명이 하나씩 켜지고, 물 위로 반사된 빛이 길게 늘어진다. 벤치에 앉아 그것만 보고 있어도 시간이 잘 간다.',
              en: 'A lakeside promenade beneath the CN Tower. As the sun sets, the tower’s spire lights up piece by piece, its reflection stretching long across the water. A bench here is enough to lose track of time.'
            },
            tags: { ko: ['CN타워 야경', '호숫가', '산책로'], en: ['CN Tower at night', 'Lakeside', 'Promenade'] },
            tip: { ko: '퀸스 키 지하철역에서 도보 5분', en: '5-minute walk from Queens Quay subway station' }
          },
          {
            h: 22.0, name: 'Ossington Strip', kr: '오싱턴 스트립', lat: 43.6485, lng: -79.42, category: 'nightlife',
            desc: {
              ko: '좁은 도로 양옆으로 칵테일바와 라이브 공연장이 몰려 있는 밤의 중심가. 가게마다 컨셉이 완전히 달라서 한 집만 가도, 세 집을 옮겨 다녀도 다 재밌다. 토론토의 밤은 여기서 늦게까지 이어진다.',
              en: 'Cocktail bars and live music venues packed along a narrow street — the heart of Toronto’s night. Every spot has its own concept, so one stop or three, it’s all worth it. This is where Toronto’s nights run late.'
            },
            tags: { ko: ['칵테일바', '라이브 음악', '밤거리'], en: ['Cocktail bars', 'Live music', 'Night out'] },
            tip: { ko: '오싱턴역에서 도보 10분 — 주말은 웨이팅 있음', en: '10-minute walk from Ossington Station — expect a wait on weekends' }
          }
        ]
      }
    ]
  },

  {
    id: 'calgary',
    name: 'Calgary',
    kr: '캘거리',
    country: { ko: '캐나다', en: 'Canada' },
    routes: [
      {
        id: 'classic',
        label: { ko: '기본 코스', en: 'Classic Route' },
        hint: { ko: '처음 가는 캘거리, 정석대로', en: 'A first-timer’s essential day' },
        tagline: { ko: '로키산맥과 강, 그 사이의 다운타운', en: 'Downtown, wedged between the Rockies and the river' },
        stops: [
          {
            h: 8.0, name: 'Inglewood', kr: '잉글우드', lat: 51.0367, lng: -114.0247, category: 'coffee',
            desc: {
              ko: '캘거리에서 가장 오래된 동네. 낡은 벽돌 건물에 로스터리 카페와 빈티지숍이 들어서 있고, 아침엔 조깅하는 사람들과 강아지 산책하는 사람들만 보인다. 강변 산책로가 바로 옆이라 커피 들고 걷기 좋다.',
              en: 'Calgary’s oldest neighbourhood. Old brick buildings now hold roasteries and vintage shops, and mornings belong to joggers and dog walkers. The riverside path is right next door — perfect for a coffee walk.'
            },
            tags: { ko: ['로스터리 카페', '빈티지숍', '강변 동네'], en: ['Roastery cafés', 'Vintage shops', 'Riverside neighbourhood'] },
            tip: { ko: '9번 애비뉴 SE를 따라 걸으면 코스가 이어진다', en: 'Follow 9th Avenue SE to link the whole route' }
          },
          {
            h: 10.5, name: 'Bow River Pathway', kr: '보우 강변 산책로', lat: 51.0433, lng: -114.04, category: 'nature',
            desc: {
              ko: '도심을 가로지르는 강변 자전거·보행로. 자전거를 빌려 잉글우드에서 프린스 아일랜드 파크까지 달리면 로키산맥이 저 멀리 스카이라인 뒤로 보이는 구간이 나온다. 평지라 초보자도 부담 없다.',
              en: 'A riverside bike-and-walk path cutting through downtown. Ride from Inglewood to Prince’s Island Park and you’ll hit a stretch where the Rockies appear far behind the skyline. Flat enough for beginners.'
            },
            tags: { ko: ['강변 자전거길', '로키산맥 조망', '평지 코스'], en: ['Riverside bike path', 'Rockies views', 'Flat terrain'] },
            tip: { ko: '자전거 대여소는 강변 곳곳에 있다', en: 'Bike rental docks are scattered along the river' }
          },
          {
            h: 13.0, name: "Prince's Island Park", kr: '프린스 아일랜드 파크', lat: 51.0517, lng: -114.0645, category: 'nature',
            desc: {
              ko: '도심 한복판, 강으로 둘러싸인 섬 공원. 잔디밭에 자리 잡고 근처 East Village에서 포장해온 샌드위치로 점심을 먹는다. 여름이면 야외 공연이 열려 잔디밭 전체가 관객석이 된다.',
              en: 'An island park ringed by the river, right in the middle of downtown. Grab a sandwich from East Village and set up on the grass. In summer, outdoor concerts turn the whole lawn into an audience.'
            },
            tags: { ko: ['도심 속 섬 공원', '피크닉', '야외 공연'], en: ['Island park downtown', 'Picnic', 'Outdoor concerts'] },
            tip: { ko: '서니사이드 다리를 건너 진입 — 반려동물 동반 가능', en: 'Cross the Sunnyside footbridge — dog-friendly' }
          },
          {
            h: 15.5, name: 'Studio Bell', kr: '스튜디오 벨 (캐나다 음악 명예의 전당)', lat: 51.0475, lng: -114.0522, category: 'museum',
            desc: {
              ko: '캐나다 음악사 전체를 모아둔 박물관. 엘튼 존이 쓰던 피아노부터 지역 밴드의 데모 테이프까지, 헤드폰을 끼고 전시를 도는 동안 시간 가는 줄 모른다. 건물 외관 자체도 사진 찍기 좋다.',
              en: 'A museum collecting the whole of Canadian music history. From a piano Elton John once played to demo tapes from local bands — put on the headphones and lose track of time. The building itself is worth photographing.'
            },
            tags: { ko: ['음악 박물관', '헤드폰 전시', '독특한 건축'], en: ['Music museum', 'Headphone exhibits', 'Striking architecture'] },
            tip: { ko: '이스트빌리지역 바로 앞 — 화요일 휴관', en: 'Right by East Village Station — closed Tuesdays' }
          },
          {
            h: 18.5, name: 'Peace Bridge', kr: '피스 브릿지', lat: 51.0552, lng: -114.0745, category: 'nature',
            desc: {
              ko: '빨간 트러스 구조의 보행 전용 다리. 해질녘 강물이 주황빛으로 물들 때 다리를 건너면서 뒤돌아보면 다운타운 빌딩들이 한 줄로 늘어서 있다. 캘거리에서 가장 사진이 잘 나오는 장소.',
              en: 'A red-trussed pedestrian bridge. Cross it as the river turns orange at sunset, then look back — downtown’s buildings line up in a single row. Calgary’s most photogenic spot.'
            },
            tags: { ko: ['보행 전용 다리', '노을', '다운타운 조망'], en: ['Pedestrian bridge', 'Sunset', 'Downtown views'] },
            tip: { ko: '키치너 파크 쪽에서 건너오면 스카이라인이 정면으로 보인다', en: 'Cross from the Kensington/Peace Park side for the skyline facing you' }
          },
          {
            h: 21.5, name: "Scotsman's Hill", kr: '스코츠맨스 힐', lat: 51.0367, lng: -114.0511, category: 'nature',
            desc: {
              ko: '캘거리 새들돔 경기장 뒤 언덕. 차로 5분이면 올라가는데, 여기서 보는 다운타운 야경이 캘거리 최고로 꼽힌다. 담요 하나 깔고 앉아 반짝이는 빌딩 불빛을 오래 보게 되는 곳.',
              en: 'A hill behind the Saddledome, five minutes by car. The downtown skyline at night from up here is often called Calgary’s best view. Bring a blanket and just watch the lights for a while.'
            },
            tags: { ko: ['야경 명소', '언덕 전망대', '조용한 밤'], en: ['Night view point', 'Hilltop lookout', 'Quiet evening'] },
            tip: { ko: '차량 접근이 편함 — 대중교통은 도보 구간이 길다', en: 'Easiest by car — public transit involves a long walk' }
          }
        ]
      }
    ]
  }
];
