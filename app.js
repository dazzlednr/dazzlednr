const menus = [
  {
    name: "김치찌개 정식",
    cuisine: "korean",
    meals: ["lunch", "dinner"],
    moods: ["comfort"],
    weather: ["cold", "rain", "normal"],
    spice: 3,
    quick: true,
    solo: true,
    price: "9,000~12,000원",
    pairing: "계란말이, 공깃밥",
    reason: "뜨끈한 국물과 밥 조합이 확실해서 몸이 처지는 날에도 실패 확률이 낮아요.",
  },
  {
    name: "비빔밥",
    cuisine: "korean",
    meals: ["lunch", "dinner"],
    moods: ["fresh", "comfort"],
    weather: ["normal", "hot"],
    spice: 2,
    quick: true,
    solo: true,
    price: "8,000~11,000원",
    pairing: "된장국, 도토리묵",
    reason: "채소와 밥이 균형 있게 들어가서 가볍지만 허전하지 않은 선택이에요.",
  },
  {
    name: "초밥 세트",
    cuisine: "japanese",
    meals: ["lunch", "dinner"],
    moods: ["fresh", "fun"],
    weather: ["normal", "hot"],
    spice: 0,
    quick: false,
    solo: true,
    price: "14,000~22,000원",
    pairing: "미소국, 냉모밀",
    reason: "깔끔하고 산뜻한 맛이라 입맛은 살리고 식사는 무겁지 않게 마무리돼요.",
  },
  {
    name: "돈코츠 라멘",
    cuisine: "japanese",
    meals: ["lunch", "dinner", "late"],
    moods: ["comfort", "fun"],
    weather: ["cold", "rain"],
    spice: 1,
    quick: true,
    solo: true,
    price: "10,000~14,000원",
    pairing: "교자, 반숙란",
    reason: "진한 국물과 면이 빠르게 만족감을 줘서 쌀쌀하거나 비 오는 날 잘 맞아요.",
  },
  {
    name: "마라샹궈",
    cuisine: "chinese",
    meals: ["dinner", "late"],
    moods: ["fun"],
    weather: ["cold", "rain", "normal"],
    spice: 5,
    quick: false,
    solo: false,
    price: "16,000~28,000원",
    pairing: "꿔바로우, 차가운 음료",
    reason: "강한 향신료와 매운맛이 필요할 때 확실히 기분 전환이 되는 메뉴예요.",
  },
  {
    name: "짜장면과 탕수육",
    cuisine: "chinese",
    meals: ["lunch", "dinner"],
    moods: ["comfort"],
    weather: ["normal", "rain"],
    spice: 0,
    quick: true,
    solo: false,
    price: "9,000~18,000원",
    pairing: "단무지, 짬뽕국물",
    reason: "익숙한 맛으로 빠르게 배를 채우고 싶을 때 가장 편한 조합이에요.",
  },
  {
    name: "토마토 파스타",
    cuisine: "western",
    meals: ["lunch", "dinner"],
    moods: ["fresh", "fun"],
    weather: ["normal"],
    spice: 1,
    quick: false,
    solo: true,
    price: "12,000~18,000원",
    pairing: "그린 샐러드, 마늘빵",
    reason: "산미와 감칠맛이 선명해서 무겁지 않게 분위기를 바꾸기 좋아요.",
  },
  {
    name: "수제버거",
    cuisine: "western",
    meals: ["lunch", "dinner", "late"],
    moods: ["comfort", "fun"],
    weather: ["normal"],
    spice: 1,
    quick: true,
    solo: true,
    price: "11,000~17,000원",
    pairing: "감자튀김, 피클",
    reason: "한 손에 잡히는 든든함이 있고 취향대로 소스와 패티를 고르기 쉬워요.",
  },
  {
    name: "분짜",
    cuisine: "asian",
    meals: ["lunch", "dinner"],
    moods: ["fresh", "fun"],
    weather: ["hot", "normal"],
    spice: 1,
    quick: false,
    solo: true,
    price: "11,000~15,000원",
    pairing: "짜조, 라임 소다",
    reason: "새콤달콤한 소스와 허브 향이 더운 날 입맛을 산뜻하게 살려줘요.",
  },
  {
    name: "쌀국수",
    cuisine: "asian",
    meals: ["breakfast", "lunch", "dinner"],
    moods: ["comfort", "fresh"],
    weather: ["cold", "rain", "normal"],
    spice: 1,
    quick: true,
    solo: true,
    price: "9,000~13,000원",
    pairing: "스프링롤, 고수 추가",
    reason: "부담은 적고 국물은 따뜻해서 아침부터 저녁까지 무난하게 어울려요.",
  },
  {
    name: "샐러드 볼",
    cuisine: "western",
    meals: ["breakfast", "lunch"],
    moods: ["fresh"],
    weather: ["hot", "normal"],
    spice: 0,
    quick: true,
    solo: true,
    price: "10,000~15,000원",
    pairing: "수프, 통밀빵",
    reason: "몸을 가볍게 두고 싶을 때 단백질과 채소를 한 번에 챙기기 좋아요.",
  },
  {
    name: "닭갈비",
    cuisine: "korean",
    meals: ["dinner"],
    moods: ["fun", "comfort"],
    weather: ["cold", "normal"],
    spice: 4,
    quick: false,
    solo: false,
    price: "13,000~18,000원",
    pairing: "막국수, 볶음밥",
    reason: "매콤한 양념과 볶음밥 마무리까지 있어 여럿이 먹을 때 만족도가 높아요.",
  },
];

const form = document.querySelector("#menuForm");
const results = document.querySelector("#results");
const template = document.querySelector("#resultCardTemplate");
const spiceRange = document.querySelector("#spiceRange");
const spiceOutput = document.querySelector("#spiceOutput");

function getFormState() {
  const data = new FormData(form);
  return {
    mood: data.get("mood"),
    weather: data.get("weather"),
    meal: data.get("meal"),
    cuisine: data.get("cuisine"),
    spice: Number(data.get("spice")),
    quick: data.has("quick"),
    solo: data.has("solo"),
  };
}

function scoreMenu(menu, state) {
  let score = 0;

  if (menu.moods.includes(state.mood)) score += 28;
  if (menu.weather.includes(state.weather)) score += 22;
  if (state.meal === "any" || menu.meals.includes(state.meal)) score += 18;
  if (state.cuisine === "any" || menu.cuisine === state.cuisine) score += 18;

  score += Math.max(0, 14 - Math.abs(menu.spice - state.spice) * 4);
  if (state.quick && menu.quick) score += 10;
  if (state.solo && menu.solo) score += 10;
  if (state.quick && !menu.quick) score -= 10;
  if (state.solo && !menu.solo) score -= 8;

  return score + Math.random() * 4;
}

function renderRecommendations() {
  const state = getFormState();
  const ranked = menus
    .map((menu) => ({ ...menu, score: scoreMenu(menu, state) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  results.replaceChildren();

  ranked.forEach((menu, index) => {
    const card = template.content.cloneNode(true);
    card.querySelector(".rank").textContent = `${index + 1}순위`;
    card.querySelector(".tag").textContent = cuisineLabel(menu.cuisine);
    card.querySelector("h3").textContent = menu.name;
    card.querySelector(".reason").textContent = menu.reason;
    card.querySelector(".price").textContent = menu.price;
    card.querySelector(".spice").textContent = `${menu.spice} / 5`;
    card.querySelector(".pairing").textContent = menu.pairing;
    results.append(card);
  });
}

function cuisineLabel(cuisine) {
  return {
    korean: "한식",
    japanese: "일식",
    chinese: "중식",
    western: "양식",
    asian: "아시안",
  }[cuisine];
}

spiceRange.addEventListener("input", () => {
  spiceOutput.textContent = spiceRange.value;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderRecommendations();
});

renderRecommendations();
