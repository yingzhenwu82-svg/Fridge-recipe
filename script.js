const QUICK_INGREDIENTS = [
  "雞蛋", "番茄", "豆腐", "高麗菜", "洋蔥", "蒜頭",
  "雞胸肉", "豬肉片", "青蔥", "馬鈴薯", "紅蘿蔔",
  "泡菜", "起司", "白飯", "麵條", "蘑菇", "櫛瓜", "鮭魚"
];

const RECIPES = [
  {
    id: "tomato-egg",
    title: "家常番茄炒蛋",
    style: "快炒",
    time: "15 分鐘",
    difficulty: "簡單",
    description: "酸甜下飯的經典清冰箱料理，只要幾樣常見食材就能快速上桌。",
    ingredients: ["番茄", "雞蛋", "青蔥", "蒜頭"],
    seasonings: ["鹽巴", "糖", "醬油或番茄醬", "食用油"],
    steps: [
      "番茄切塊，雞蛋打散加少許鹽巴，青蔥切段、蒜頭切末。",
      "熱鍋倒油，先將蛋液炒至半熟後盛起備用。",
      "原鍋爆香蒜末，放入番茄翻炒至稍微出水軟化。",
      "加入少許糖與鹽巴調味（喜歡濃郁可加一點番茄醬）。",
      "倒回炒好的蛋快速拌勻，撒上蔥花即可起鍋。"
    ]
  },
  {
    id: "kimchi-pork-rice",
    title: "泡菜豬肉蓋飯",
    style: "飯麵",
    time: "20 分鐘",
    difficulty: "簡單",
    description: "把剩餘的泡菜、肉片和白飯變成香辣開胃的一碗飯。",
    ingredients: ["泡菜", "豬肉片", "洋蔥", "白飯", "雞蛋"],
    seasonings: ["醬油", "麻油", "少許糖"],
    steps: [
      "洋蔥切絲，豬肉片切適口大小。",
      "熱鍋先炒香洋蔥絲，再加入豬肉片炒至變色。",
      "倒入泡菜與少許泡菜汁拌炒，加入一點醬油與糖平衡酸度。",
      "將炒好的泡菜豬肉鋪在熱白飯上，放上一顆煎蛋或淋點麻油即可享用。"
    ]
  },
  {
    id: "cabbage-tofu-soup",
    title: "高麗菜豆腐蛋花湯",
    style: "湯品",
    time: "15 分鐘",
    difficulty: "超簡單",
    description: "清爽暖胃又有飽足感，適合把快吃不完的蔬菜跟豆腐一次清掉。",
    ingredients: ["高麗菜", "豆腐", "雞蛋", "青蔥"],
    seasonings: ["鹽巴", "白胡椒粉", "香油"],
    steps: [
      "高麗菜洗淨撕成小片，豆腐切小塊，雞蛋打散。",
      "鍋中加水煮滾，放入高麗菜與豆腐煮約 5 分鐘至蔬菜軟嫩。",
      "轉中小火，慢慢淋入蛋液形成漂亮蛋花。",
      "加入鹽巴、白胡椒粉調味，起鍋前滴幾滴香油並撒上蔥花。"
    ]
  },
  {
    id: "onion-chicken-don",
    title: "洋蔥雞肉親子丼",
    style: "飯麵",
    time: "20 分鐘",
    difficulty: "簡單",
    description: "甜軟的洋蔥搭配滑嫩蛋液與雞肉，輕鬆做出暖心丼飯。",
    ingredients: ["雞胸肉", "洋蔥", "雞蛋", "白飯", "青蔥"],
    seasonings: ["醬油 2 大匙", "糖 1 小匙", "水 100ml"],
    steps: [
      "雞胸肉切小塊，洋蔥切絲，雞蛋稍微打散。",
      "鍋中加入水、醬油、糖煮滾，放入洋蔥煮軟。",
      "加入雞肉塊煮至全熟。",
      "淋上蛋液蓋上鍋蓋悶約 30 秒，起鍋倒在白飯上撒蔥花即完成。"
    ]
  },
  {
    id: "garlic-soy-noodles",
    title: "蒜香蔥油拌麵",
    style: "飯麵",
    time: "10 分鐘",
    difficulty: "超簡單",
    description: "冰箱幾乎空空的時候也能做的深夜救星。",
    ingredients: ["麵條", "蒜頭", "青蔥", "雞蛋"],
    seasonings: ["醬油", "香油或食用油", "少許糖"],
    steps: [
      "煮一鍋滾水把麵條煮熟後撈起備用。",
      "另一鍋放油，小火爆香蒜末與蔥段至香氣散出。",
      "加入醬油與少許糖關火，利用餘溫激出醬香。",
      "將醬汁淋在熱麵條上拌勻，再搭配一顆荷包蛋。"
    ]
  }
];

// 料理技法與風味組合庫（打破單一模板）
const FLAVOR_PROFILES = [
  {
    id: "garlic-butter",
    name: "蒜香奶油",
    styles: ["快炒", "懶人"],
    seasonings: ["無鹽奶油或食用油", "蒜末", "黑胡椒", "鹽巴"],
    finish: "起鍋前放一小塊奶油拌出奶香，最後撒黑胡椒。"
  },
  {
    id: "soy-ginger",
    name: "日式醬燒",
    styles: ["快炒", "飯麵"],
    seasonings: ["醬油", "味醂或一點糖", "米酒", "白芝麻"],
    finish: "醬汁收至微稠、巴附在食材表面後關火。"
  },
  {
    id: "spicy-korean",
    name: "韓式辣醬",
    styles: ["飯麵", "懶人"],
    seasonings: ["韓式辣醬", "蒜末", "麻油", "少許糖"],
    finish: "拌入辣醬炒出紅油，起鍋淋幾滴麻油提香。"
  },
  {
    id: "black-pepper",
    name: "黑胡椒鐵板",
    styles: ["快炒", "懶人"],
    seasonings: ["粗粒黑胡椒", "醬油膏或蠔油", "蒜片", "奶油"],
    finish: "大火收乾多餘水分，讓黑胡椒香氣扒住表面。"
  },
  {
    id: "miso-clear",
    name: "味噌暖湯",
    styles: ["湯品"],
    seasonings: ["味噌", "柴魚粉或昆布高湯", "蔥花", "白胡椒"],
    finish: "關火後再把味噌溶入湯中，避免沸騰破壞香氣。"
  },
  {
    id: "tomato-herb",
    name: "茄汁義式",
    styles: ["湯品", "飯麵", "懶人"],
    seasonings: ["番茄糊或番茄醬", "義式香料", "橄欖油", "起司粉"],
    finish: "煮出濃郁茄汁後撒上起司或羅勒葉。"
  },
  {
    id: "sesame-chili",
    name: "椒麻拌香",
    styles: ["飯麵", "快炒"],
    seasonings: ["辣油", "醬油", "烏醋或白醋", "蒜末"],
    finish: "淋上酸辣醬汁快速拌勻，保留蔬菜脆度。"
  }
];

const COOKING_METHODS = {
  快炒: ["大火快炒", "乾煸爆香", "滑炒嫩煎"],
  湯品: ["滾水燉煮", "濃湯收汁", "清涮煮湯"],
  飯麵: ["鍋炒拌勻", "醬汁燴煮", "烘蛋蓋飯"],
  懶人: ["平底鍋悶蒸", "氣炸／烤箱焗烤", "電鍋一鍋煮"]
};

const ROLE_RULES = {
  staple: ["白飯", "麵條", "冬粉", "吐司", "馬鈴薯", "地瓜"],
  protein: ["雞胸肉", "豬肉片", "牛肉", "鮭魚", "蝦仁", "雞蛋", "豆腐", "豆干"],
  aromatic: ["蒜頭", "洋蔥", "青蔥", "薑", "辣椒", "九層塔"],
  veggie: ["番茄", "高麗菜", "紅蘿蔔", "泡菜", "蘑菇", "櫛瓜", "青花菜", "菠菜"]
};

let selectedIngredients = [];
let favorites = JSON.parse(localStorage.getItem("fridgeFavorites") || "[]");
let recentComboKeys = [];
let lastGeneratedList = [];

const ingredientInput = document.getElementById("ingredientInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const quickChips = document.getElementById("quickChips");
const selectedTags = document.getElementById("selectedTags");
const selectedCount = document.getElementById("selectedCount");
const styleSelect = document.getElementById("styleSelect");
const generateBtn = document.getElementById("generateBtn");
const randomBtn = document.getElementById("randomBtn");

const resultSection = document.getElementById("resultSection");
const resultTitle = document.getElementById("resultTitle");
const recipeList = document.getElementById("recipeList");

const favoriteSection = document.getElementById("favoriteSection");
const favoriteList = document.getElementById("favoriteList");
const showFavoritesBtn = document.getElementById("showFavoritesBtn");
const backToResultsBtn = document.getElementById("backToResultsBtn");
const favCount = document.getElementById("favCount");

// 在結果標題旁動態加一顆「換一批做法」按鈕
const rerollBtn = document.createElement("button");
rerollBtn.id = "rerollBtn";
rerollBtn.className = "btn btn-outline";
rerollBtn.textContent = "換一批做法";
showFavoritesBtn.parentElement.insertBefore(rerollBtn, showFavoritesBtn);

function init() {
  renderQuickChips();
  renderSelectedTags();
  updateFavCount();
}

function renderQuickChips() {
  quickChips.innerHTML = "";
  QUICK_INGREDIENTS.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = `+ ${item}`;
    btn.onclick = () => addIngredient(item);
    quickChips.appendChild(btn);
  });
}

function addIngredient(raw) {
  const name = raw.trim();
  if (!name) return;
  if (!selectedIngredients.includes(name)) {
    selectedIngredients.push(name);
    renderSelectedTags();
  }
  ingredientInput.value = "";
  ingredientInput.focus();
}

function removeIngredient(name) {
  selectedIngredients = selectedIngredients.filter((i) => i !== name);
  renderSelectedTags();
}

function renderSelectedTags() {
  selectedCount.textContent = selectedIngredients.length;
  if (selectedIngredients.length === 0) {
    selectedTags.innerHTML = `<p class="empty-hint">尚未加入任何食材，先輸入或點選上方的食材吧！</p>`;
    return;
  }
  selectedTags.innerHTML = "";
  selectedIngredients.forEach((item) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.innerHTML = `${item} <button aria-label="移除 ${item}">&times;</button>`;
    tag.querySelector("button").onclick = () => removeIngredient(item);
    selectedTags.appendChild(tag);
  });
}

function classifyIngredients(ingredients) {
  const buckets = { staple: [], protein: [], aromatic: [], veggie: [], other: [] };
  ingredients.forEach((item) => {
    let matched = false;
    for (const [role, keywords] of Object.entries(ROLE_RULES)) {
      if (keywords.some((k) => item.includes(k) || k.includes(item))) {
        buckets[role].push(item);
        matched = true;
        break;
      }
    }
    if (!matched) buckets.other.push(item);
  });
  return buckets;
}

function pickRandom(arr, excludeFn = null) {
  const candidates = excludeFn ? arr.filter((x) => !excludeFn(x)) : arr;
  const pool = candidates.length > 0 ? candidates : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildVariedCustomRecipe(ingredients, style, variantIndex = 0) {
  const allStyles = ["快炒", "湯品", "飯麵", "懶人"];
  const chosenStyle = style === "all" ? pickRandom(allStyles) : style;

  const flavorCandidates = FLAVOR_PROFILES.filter((f) => f.styles.includes(chosenStyle));
  const flavor = pickRandom(
    flavorCandidates.length ? flavorCandidates : FLAVOR_PROFILES,
    (f) => recentComboKeys.includes(`${chosenStyle}:${f.id}`)
  );
  const method = pickRandom(COOKING_METHODS[chosenStyle] || ["拌炒"]);

  const comboKey = `${chosenStyle}:${flavor.id}:${method}`;
  recentComboKeys.push(comboKey);
  if (recentComboKeys.length > 8) recentComboKeys.shift();

  const buckets = classifyIngredients(ingredients);
  const shuffledIngs = shuffle(ingredients);
  const heroIngs = shuffledIngs.slice(0, Math.min(3, shuffledIngs.length));

  const prepLines = [];
  if (buckets.aromatic.length) {
    prepLines.push(`辛香料（${buckets.aromatic.join("、")}）切末或切絲備用。`);
  }
  if (buckets.protein.length) {
    prepLines.push(`蛋白質（${buckets.protein.join("、")}）切適口大小，可先抓少許鹽或米酒去腥。`);
  }
  const vegAndOther = [...buckets.veggie, ...buckets.other];
  if (vegAndOther.length) {
    prepLines.push(`蔬菜／配料（${vegAndOther.join("、")}）洗淨切塊，耐煮者切小一點。`);
  }
  if (prepLines.length === 0) {
    prepLines.push(`將 ${ingredients.join("、")} 洗淨並切成好入口的大小。`);
  }

  const cookSteps = [...prepLines];
  if (chosenStyle === "湯品") {
    cookSteps.push(`鍋中放少許油先炒香 ${buckets.aromatic.concat(buckets.protein).join("、") || heroIngs.join("、")}。`);
    cookSteps.push(`倒入高湯或清水煮滾，放入根莖與主食材煮至軟熟，最後下葉菜或蛋花。`);
    cookSteps.push(`以 ${flavor.seasonings.slice(0, 2).join("、")} 調味，${flavor.finish}`);
  } else if (chosenStyle === "懶人") {
    cookSteps.push(`以 ${method} 方式將 ${ingredients.join("、")} 分層鋪好，淋上 ${flavor.seasonings[0]}。`);
    cookSteps.push(`加入 ${flavor.seasonings.slice(1, 3).join("、")}，控溫加熱至食材熟透。`);
    cookSteps.push(flavor.finish);
  } else {
    cookSteps.push(`熱鍋採「${method}」：先下 ${buckets.aromatic.join("、") || "油"} 爆香，再煎炒 ${buckets.protein.join("、") || heroIngs[0]} 至表面微焦。`);
    if (buckets.staple.length) {
      cookSteps.push(`加入 ${vegAndOther.join("、")} 翻炒後，倒入主食（${buckets.staple.join("、")}）打散拌勻。`);
    } else if (vegAndOther.length) {
      cookSteps.push(`放入 ${vegAndOther.join("、")} 拌炒至熟度剛好。`);
    }
    cookSteps.push(`調入 ${flavor.seasonings.join("、")}，${flavor.finish}`);
  }

  const title = `${flavor.name}${heroIngs.join("＋")}${method.slice(-2)}（#${variantIndex + 1}）`;

  return {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    isCustom: true,
    title,
    style: chosenStyle,
    time: chosenStyle === "湯品" ? "約 20 分鐘" : "約 12～18 分鐘",
    difficulty: "變化版",
    description: `以「${flavor.name} × ${method}」重新拆解你的冰箱食材，避免每次都煮成同一套。`,
    ingredients: [...ingredients],
    haveList: [...ingredients],
    missList: [],
    matchRate: 100,
    seasonings: flavor.seasonings,
    steps: cookSteps
  };
}

function generateRecipes(isReroll = false) {
  if (selectedIngredients.length === 0) {
    alert("請先輸入至少一項冰箱裡的食材喔！");
    ingredientInput.focus();
    return;
  }

  const style = styleSelect.value;
  // 每次產生 2 種不同風味的客製化方案 + 匹配的內建食譜
  const customA = buildVariedCustomRecipe(selectedIngredients, style, isReroll ? 1 : 0);
  const customB = buildVariedCustomRecipe(selectedIngredients, style, isReroll ? 2 : 1);

  let matched = RECIPES.map((recipe) => {
    const haveList = recipe.ingredients.filter((ing) =>
      selectedIngredients.some((userIng) => userIng.includes(ing) || ing.includes(userIng))
    );
    const missList = recipe.ingredients.filter((ing) => !haveList.includes(ing));
    const matchRate = Math.round((haveList.length / recipe.ingredients.length) * 100);
    return { ...recipe, haveList, missList, matchRate };
  }).filter((r) => r.haveList.length > 0);

  if (style !== "all") matched = matched.filter((r) => r.style === style);
  matched = shuffle(matched).sort((a, b) => b.matchRate - a.matchRate);

  const finalResults = [customA, customB, ...matched.slice(0, 3)];
  lastGeneratedList = finalResults;

  resultTitle.textContent = `為你的 ${selectedIngredients.length} 項食材生成了 ${finalResults.length} 種方案`;
  renderRecipeCards(finalResults, recipeList);

  favoriteSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  if (!isReroll) resultSection.scrollIntoView({ behavior: "smooth" });
}

function showRandomRecipe() {
  // 隨機挑 2～4 個快速食材，再跑一次客製化組合，真正做到「隨機輸入＋不同菜」
  const pickedIngs = shuffle(QUICK_INGREDIENTS).slice(0, 2 + Math.floor(Math.random() * 3));
  selectedIngredients = pickedIngs;
  renderSelectedTags();

  const style = styleSelect.value;
  const customDish = buildVariedCustomRecipe(pickedIngs, style, Math.floor(Math.random() * 9));
  const fallback = pickRandom(RECIPES);
  const picked = {
    ...fallback,
    id: `${fallback.id}-${Date.now()}`,
    haveList: [],
    missList: fallback.ingredients,
    matchRate: null
  };

  lastGeneratedList = [customDish, picked];
  resultTitle.textContent = "隨機抽了冰箱食材，給你這兩道靈感！";
  renderRecipeCards(lastGeneratedList, recipeList);

  favoriteSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth" });
}

function toggleFavorite(recipe) {
  const exists = favorites.some((f) => f.title === recipe.title);
  if (exists) {
    favorites = favorites.filter((f) => f.title !== recipe.title);
  } else {
    favorites.push(recipe);
  }
  localStorage.setItem("fridgeFavorites", JSON.stringify(favorites));
  updateFavCount();
}

function updateFavCount() {
  favCount.textContent = favorites.length;
}

function renderRecipeCards(recipes, container) {
  container.innerHTML = "";
  if (recipes.length === 0) {
    container.innerHTML = `<div class="card"><p class="empty-hint">目前還沒有收藏的食譜喔！</p></div>`;
    return;
  }

  recipes.forEach((recipe) => {
    const isFav = favorites.some((f) => f.title === recipe.title);
    const card = document.createElement("article");
    card.className = `recipe-card ${recipe.isCustom ? "custom-card" : ""}`;

    const haveBadges = (recipe.haveList || [])
      .map((i) => `<span class="ing-badge ing-have">✓ 已有：${i}</span>`)
      .join("");
    const missBadges = (recipe.missList || [])
      .map((i) => `<span class="ing-badge ing-miss">可補／略過：${i}</span>`)
      .join("");
    const seasoningBadges = (recipe.seasonings || [])
      .map((s) => `<span class="ing-badge ing-seasoning">${s}</span>`)
      .join("");
    const stepsHtml = recipe.steps.map((step) => `<li>${step}</li>`).join("");

    card.innerHTML = `
      <div class="recipe-top">
        <div>
          <h3 class="recipe-title">${recipe.title}</h3>
          <div class="recipe-meta">
            <span class="meta-pill">${recipe.style}</span>
            <span class="meta-pill">${recipe.time}</span>
            <span class="meta-pill">${recipe.difficulty}</span>
            ${recipe.matchRate !== null ? `<span class="match-pill">符合度 ${recipe.matchRate}%</span>` : ""}
          </div>
        </div>
        <button class="fav-btn ${isFav ? "active" : ""}">
          ${isFav ? "已收藏" : "收藏食譜"}
        </button>
      </div>
      <p class="recipe-desc">${recipe.description}</p>
      <div class="recipe-block">
        <h4>所需食材</h4>
        <div class="ing-badges">${haveBadges}${missBadges}</div>
      </div>
      <div class="recipe-block">
        <h4>建議調味料</h4>
        <div class="ing-badges">${seasoningBadges}</div>
      </div>
      <div class="recipe-block">
        <h4>料理步驟</h4>
        <ol class="steps-list">${stepsHtml}</ol>
      </div>
    `;

    const favBtn = card.querySelector(".fav-btn");
    favBtn.onclick = () => {
      toggleFavorite(recipe);
      const nowFav = favorites.some((f) => f.title === recipe.title);
      favBtn.classList.toggle("active", nowFav);
      favBtn.textContent = nowFav ? "已收藏" : "收藏食譜";
      if (container === favoriteList) renderRecipeCards(favorites, favoriteList);
    };

    container.appendChild(card);
  });
}

addBtn.onclick = () => addIngredient(ingredientInput.value);
ingredientInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addIngredient(ingredientInput.value);
});
clearBtn.onclick = () => {
  selectedIngredients = [];
  renderSelectedTags();
};
generateBtn.onclick = () => generateRecipes(false);
rerollBtn.onclick = () => generateRecipes(true);
randomBtn.onclick = showRandomRecipe;

showFavoritesBtn.onclick = () => {
  resultSection.classList.add("hidden");
  favoriteSection.classList.remove("hidden");
  renderRecipeCards(favorites, favoriteList);
};

backToResultsBtn.onclick = () => {
  favoriteSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
};

init();