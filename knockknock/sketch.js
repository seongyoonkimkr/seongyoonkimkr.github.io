const BG_NORMAL = "#F5F3ED";
const BG_BOTH_ON = "#fff6bd";
// 낮 / 밤 글자색 (INK = 진한 글자와 선, MUTED = 흐린 글자)
const INK_DAY = "#39372F";
const MUTED_DAY = "#8D897F";
const INK_NIGHT = "#F2F2F2";
const MUTED_NIGHT = "#A8A8A8";

// 지금 쓰는 색
let INK = INK_DAY;
let MUTED = MUTED_DAY;

// 밤 배경색
const BG_NIGHT = "#1C1C1C";
const BG_BOTH_ON_NIGHT = "#3A3A3A";
const GREEN = "#00ff11";

const SIGNAL_DURATION = 60 * 60 * 1000;
// 사용할 폰트 (영어 / 한글)
const FONT_EN = "Klee One";
const FONT_KO = "Gaegu";
// 한글 글자 크기 배율 (1.25 = 25% 크게)
const KO_SCALE = 1.25;

let myStatus = false;
let friendStatus = false;

let myStatusStart = 0;
let friendStatusStart = 0;

let myCity = "Asia/Seoul";
let friendCity = "Asia/Seoul";

const cityOptions = [
  { name: "KOREA", zone: "Asia/Seoul" },
  { name: "FRANCE", zone: "Europe/Paris" },
  { name: "STOCKHOLM", zone: "Europe/Stockholm" },
  { name: "NEW YORK", zone: "America/New_York" },
  { name: "SHANGHAI", zone: "Asia/Shanghai" },
  { name: "TOKYO", zone: "Asia/Tokyo" },
  { name: "BANGKOK", zone: "Asia/Bangkok" },
  { name: "SYDNEY", zone: "Australia/Sydney" },
];

let mySelect;
let friendSelect;
let poseLabelsLogged = false;
let lastPredictionLogTime = 0;

let myCharImg;
let friendCharImg;

// 말풍선 문구 옵션 (none = 말풍선 지우기, custom = 직접 입력)
const messageOptions = ["none", "play", "busy", "urgent", "custom"];

// 말풍선은 이 시간이 지나면 사라져요 (밀리초)
const MESSAGE_DURATION = 60 * 60 * 1000;

// [내 쪽, 친구 쪽]에서 선택한 문구. "" 이면 말풍선 없음
let messages = ["", ""];
// [내 쪽, 친구 쪽] 말풍선을 고른 시각
let messageStart = [0, 0];

// [내 쪽, 친구 쪽] 메뉴가 펼쳐져 있는지
let menuOpen = [false, false];

// 메뉴 상자 크기
const MENU_W = 180;
const MENU_H = 36;
const MENU_STEP = 40;
const MENU_FONT = 18;
const CHAR_RAISE = 1 / 6;

// 스위치 높이
const SWITCH_H = 56;

// 선 굵기
const LINE_BOOST = 1.7;

// 발자국 이미지
let footprintImg;

// 캐릭터 한쪽에 쌓이는 발자국 최대 개수
const MAX_FOOTPRINTS = 8;

// [내 쪽, 친구 쪽]에 찍힌 발자국들
let footprints = [[], []];

// 노크가 인식되는 동안 파동/발자국을 만드는 간격 (밀리초)
const KNOCK_COOLDOWN = 350;
let lastKnockTime = 0;

// 노크가 몇 번 인식될 때마다 파동을 만들지
const RIPPLE_EVERY = 2;
let knockCount = 0;

// 발자국 설정
const FOOTPRINT_NEAR = 0.45; // 캐릭터와 가장 가까운 거리
const FOOTPRINT_FAR = 0.65; // 캐릭터와 가장 먼 거리
const FOOTPRINT_Y_MIN = -0.3; // 위쪽 한계 (캐릭터 중심 기준)
const FOOTPRINT_Y_MAX = 0.25; // 아래쪽 한계
const FOOTPRINT_SPACING = 0.4; // 발자국 사이 간격
const FOOTPRINT_OPACITY = 0.55; // 투명도

// 낮/밤 기준 시각 (밤 → 낮 / 낮 → 밤으로 바뀌는 시각)
const SUNRISE_HOUR = 6;
const SUNSET_HOUR = 18;
const TWILIGHT = 0.5;

// 색상 반전 이미지
let myCharImgInv;
let friendCharImgInv;
let footprintImgInv;

// 지금 그리고 있는 쪽 (0 = 내 쪽, 1 = 친구 쪽)
let currentSide = 0;
// 흰 윤곽선 두께
const OUTLINE_THICKNESS = 0.012;
// 둘 다 ON일 때 노란 배경으로
let bothOnBlend = 0;

// 첫 화면에서 고른 이름(원)과 도시 메뉴
let selectedRole = null; // 0 = SEONGYOON, 1 = HEESEO, null = 아직 안 고름
let citySelect;
const MY_DEFAULT_CITY = "Asia/Seoul";
const FRIEND_DEFAULT_CITY = "Asia/Seoul";

// 시차를 계산할 기준 지역
const KOREA_ZONE = "Asia/Seoul";

// 말풍선 배경색
const BUBBLE_BG = "#FFFEF7";

// OK 버튼 크기
const OK_W = 150;
const OK_H = 46;

// 통화 기록 (캘린더)
let callRecords = [];
let calYear;
let calMonth;
let selectedDateKey = "";
let selectedDuration = null;
let savedUntil = 0;

// 며칠 이상 통화가 없으면 빨간 점을 보일지
const CALL_ALERT_DAYS = 7;

// 통화를 안 한 지 며칠에 가장 파래질지
const PALE_FULL_DAYS = 30;

// 가장 파랄 때의 색 (R, G, B)
const PALE_COLOR = [110, 150, 235];

// 공유 링크
let dbUrl = readSavedDbUrl();

// 안내 문구
let syncMessage = "";
let syncMessageUntil = 0;

// 서버에서 새 기록을 불러오는 간격 (밀리초)
const SYNC_INTERVAL = 10000;
let callsLoaded = false;
let callsError = false;

// 옵션 버튼 크기
const PILL_H = 42;
const PILL_STEP = 50;

const durationOptions = [
  { label: "10 MIN", minutes: 10 },
  { label: "1 HOUR", minutes: 60 },
  { label: "2 HOURS", minutes: 120 },
  { label: "3 HOURS", minutes: 180 },
  { label: "4+ HOURS", minutes: 240 },
];

const MONTH_NAMES = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

// 화면 상태: "select" = 사용자 선택 화면, "main" = 메인 화면
let screenMode = "select";

// 0 = SEONGYOON(나), 1 = HEESEO(친구), null = 아직 선택 안 함
let userRole = null;

// ------------------------------------------
// 2. 카메라와 Teachable Machine
// ------------------------------------------

const MODEL_URL = "https://teachablemachine.withgoogle.com/models/jLyhQB56W/";

const KNOCK_THRESHOLD = 0.85;

// Teachable Machine 클래스 이름
const KNOCK_RIGHT_CLASS_NAME = "Class 2";
const KNOCK_LEFT_CLASS_NAME = "Class 3";

// 손목 위치에 생성되는 파동
let handRipples = [];

let model = null;
let modelLoading = false;
let predictionRunning = false;

let camera;
let cameraOpen = false;
let cameraMessage = "LOADING CAMERA...";

let knockWasDetected = false;
let knockFootprintActive = false;

// ------------------------------------------
// 모바일 화면 및 클릭 제어
// ------------------------------------------

let ignoreTapUntil = 0;
let wheelLockUntil = 0;

let layoutOverride = null;
let touchScreen = false;

const SHOW_DEBUG = false;

// 터치스크린이거나, 세로로 긴 화면이거나, 폭이 좁으면 모바일 배치 사용
function isMobile() {
  if (layoutOverride === null) {
    layoutOverride =
      new URLSearchParams(window.location.search).get("layout") || "";
    touchScreen = window.matchMedia("(pointer: coarse)").matches;
  }

  if (layoutOverride === "mobile") return true;
  if (layoutOverride === "desktop") return false;

  return touchScreen || width < height || width < 760;
}

let pageIndex = 0;
let scrollPos = 0;

let touchDragging = false;
let touchStartY = 0;
let touchStartScroll = 0;
let touchStartPage = 0;
let touchMoved = 0;

// ------------------------------------------
// 3. 화면 크기 및 기본 설정
// ------------------------------------------

async function setup() {
  await loadFonts();

  myCharImg = await loadImage("my_character.png");
  friendCharImg = await loadImage("friend_character.png");
  footprintImg = await loadImage("footprint.png");

  // 발자국은 밤에 흰색으로 반전
  footprintImgInv = makeInvertedImage(footprintImg);

  createCanvas(windowWidth, windowHeight);

  pixelDensity(1);
  textFont(FONT_EN);
  setupMobileScroll();

  createCitySelects();
  loadCallRecords();
  setInterval(loadCallRecords, SYNC_INTERVAL);
  setInterval(pullState, STATE_PULL_INTERVAL);
  setInterval(pushIfChanged, STATE_PUSH_INTERVAL);
  positionCitySelects();

  // 밤에 쓸 흰 윤곽선 캐릭터 만들기
  myCharImgInv = makeOutlinedImage(myCharImg);
  friendCharImgInv = makeOutlinedImage(friendCharImg);
}

// ------------------------------------------
// 4. 도시 선택 메뉴
// ------------------------------------------

function createCitySelects() {
  // 첫 화면에서 쓰는 도시 메뉴 생성.
  citySelect = createSelect();

  for (let city of cityOptions) {
    citySelect.option(city.name, city.zone);
  }

  citySelect.selected(KOREA_ZONE);

  styleCitySelect(citySelect);
}

function styleCitySelect(element) {
  element.style("background", "transparent");
  element.style("border", "none");
  element.style("border-bottom", "2px solid " + INK_DAY);
  element.style("border-radius", "0");
  element.style("padding", "6px 2px");
  element.style("font-size", "14px");
  element.style("font-family", FONT_EN + ", sans-serif");
  element.style("letter-spacing", "1px");
  element.style("color", INK_DAY);
  element.style("text-align-last", "center");
  element.style("outline", "none");
  element.style("cursor", "pointer");

  // 펼쳤을 때 나오는 목록은 밝은 배경에 어두운 글자로
  for (let opt of element.elt.options) {
    opt.style.color = INK_DAY;
    opt.style.backgroundColor = BG_NORMAL;
  }
}

function positionCitySelects() {
  // 도시 메뉴는 첫 화면에서 선택
  if (screenMode !== "select") {
    citySelect.style("display", "none");
    return;
  }

  let L = getSelectLayout();
  let selectW = min(220, width * 0.6);

  citySelect.size(selectW, 34);
  citySelect.position(width / 2 - selectW / 2, L.cityY - 17);
  citySelect.style("display", "block");
}

// ------------------------------------------
// 5. 메인 화면
// ------------------------------------------

function draw() {
  // 사용자 선택 화면
  if (screenMode === "select") {
    positionCitySelects();
    drawSelectScreen();
    return;
  }

  // 캘린더 화면
  if (screenMode === "calendar") {
    positionCitySelects();
    drawCalendarScreen();
    return;
  }

  // 둘 다 켜졌는지에 따라 노란 배경으로 서서히 전환
  updateBothOnBlend();
  updateMobileScroll();

  checkSignalExpiration();
  positionCitySelects();

  if (isMobile()) {
    // 모바일: 위아래 두 페이지
    drawMobilePages();
  } else {
    // 데스크탑: 화면을 반으로 나눠서 각자의 현지 시각(낮/밤)에 따라
    noStroke();
    fill(getSideBg(0));
    rect(0, 0, width / 2, height);
    fill(getSideBg(1));
    rect(width / 2, 0, width / 2 + 1, height);

    drawPerson(0, width * 0.25);
    drawPerson(1, width * 0.75);

    // 가운데 요소들은 항상 낮 색(진한 글자 + 종이색 바탕)
    applyTheme(0);

    drawCameraButton();
  }

  applyTheme(0);

  drawHomeButton();
  drawCalendarButton();

  // 웹캠이 켜져 있을 때만 작은 웹캠 화면과 파동 표시
  if (cameraOpen) {
    drawCameraScreen();
  }

  if (SHOW_DEBUG) drawDebugBadge();
}

// 확인용 표시
function drawDebugBadge() {
  push();

  noStroke();
  fill(0, 170);
  rect(0, height - 22, 320, 22);

  fill(255);
  textFont("sans-serif");
  textAlign(LEFT, CENTER);
  textStyle(NORMAL);
  textSize(11);
  text(
    (isMobile() ? "MOBILE " : "DESKTOP ") +
      width +
      "x" +
      height +
      "  tap " +
      round(mouseX) +
      "," +
      round(mouseY),
    8,
    height - 11,
  );

  pop();
}

// ------------------------------------------
// 6. 1시간 후 자동 OFF
// ------------------------------------------

function checkSignalExpiration() {
  let now = Date.now();

  if (myStatus && now - myStatusStart >= SIGNAL_DURATION) {
    myStatus = false;
  }

  if (friendStatus && now - friendStatusStart >= SIGNAL_DURATION) {
    friendStatus = false;
  }

  // 말풍선도 1시간이 지나면 사라짐
  for (let side = 0; side < 2; side++) {
    if (messages[side] !== "" && now - messageStart[side] >= MESSAGE_DURATION) {
      messages[side] = "";
    }
  }
}

// ------------------------------------------
// 7. 연필선 함수
// ------------------------------------------

// 동일한 선이 매 프레임 깜빡이지 않도록
// 위치와 key를 기반으로 일정한 미세 흔들림을 생성.

function pencilLine(x1, y1, x2, y2, key = 1, weight = 1.2) {
  const distance = dist(x1, y1, x2, y2);
  const steps = max(2, floor(distance / 40));

  noFill();
  stroke(INK);
  strokeWeight(weight * LINE_BOOST);
  strokeCap(ROUND);

  beginShape();

  for (let i = 0; i <= steps; i++) {
    let t = i / steps;

    let x = lerp(x1, x2, t);
    let y = lerp(y1, y2, t);

    let seed = key * 137 + i * 31;

    let offsetX = (pseudoNoise(seed) - 0.5) * 2;
    let offsetY = (pseudoNoise(seed + 17) - 0.5) * 2;

    splineVertex(x + offsetX, y + offsetY);
  }

  endShape();
}

// 간단한 고정 난수
function pseudoNoise(n) {
  let value = Math.sin(n * 12.9898) * 43758.5453;

  return value - Math.floor(value);
}

// ------------------------------------------
// 8. 연필 스타일 둥근 사각형
// ------------------------------------------

function pencilRoundedRect(x, y, w, h, radius, key = 1, weight = 1.3) {
  let corners = [
    [x + radius, y + radius, PI, PI * 1.5],
    [x + w - radius, y + radius, PI * 1.5, TWO_PI],
    [x + w - radius, y + h - radius, 0, HALF_PI],
    [x + radius, y + h - radius, HALF_PI, PI],
  ];

  noFill();
  stroke(INK);
  strokeWeight(weight * LINE_BOOST);
  strokeCap(ROUND);
  strokeJoin(ROUND);

  beginShape();

  let n = 0;

  for (let corner of corners) {
    for (let i = 0; i <= 8; i++) {
      let angle = lerp(corner[2], corner[3], i / 8);

      let seed = key * 211 + n * 19;
      n++;

      let ox = (pseudoNoise(seed) - 0.5) * 1.6;
      let oy = (pseudoNoise(seed + 9) - 0.5) * 1.6;

      vertex(
        corner[0] + cos(angle) * radius + ox,
        corner[1] + sin(angle) * radius + oy,
      );
    }
  }

  endShape(CLOSE);
}
// ------------------------------------------
// 9. 헤더
// ------------------------------------------

function drawHeader() {
  noStroke();
  fill(INK);

  textAlign(LEFT, CENTER);
  textSize(23);
  textStyle(BOLD);

  text("DOOR'S OPEN", 40, 48);

  fill(MUTED);
  textSize(9);
  textStyle(NORMAL);

  textAlign(RIGHT, CENTER);

  text("A LITTLE PLACE TO HANG OUT", width - 40, 48);

  pencilLine(35, 85, width - 35, 85, 1, 1.3);
}

// ------------------------------------------
// 10. 화면 구분선
// ------------------------------------------

function drawDivider() {
  pencilLine(width / 2, 110, width / 2, height * 0.82, 2, 1.2);

  pencilLine(40, 110, width / 2 - 25, 110, 3);

  pencilLine(width / 2 + 25, 110, width - 40, 110, 4);
}

// ------------------------------------------
// 11. 각자의 화면
// ------------------------------------------

function drawPerson(side, x) {
  // 0 = SEONGYOON, 1 = HEESEO
  currentSide = side;

  let person = side === 0 ? "SEONGYOON" : "HEESEO";
  let status = side === 0 ? myStatus : friendStatus;
  let cityZone = side === 0 ? myCity : friendCity;

  let night = getNight(side);
  applyTheme(night);

  let topY = getTopY();

  noStroke();
  textAlign(CENTER, CENTER);

  // 이름
  fill(INK);
  textSize(20);
  textStyle(BOLD);

  text(person, x, topY - 9);

  // 날짜와 요일
  fill(MUTED);
  textSize(17);
  textStyle(NORMAL);

  text(getLocalDate(cityZone), x, topY + 65);

  // 현지 시각 + AM/PM
  drawClock(x, topY + 105, cityZone);

  textAlign(CENTER, CENTER);

  // 도시 이름
  fill(INK);
  textSize(18);
  textStyle(BOLD);

  text(getCityName(cityZone), x, topY + 158);

  // 한국 시간과의 차이
  let diffText = getKoreaDiffText(cityZone);

  if (diffText !== "") {
    fill(MUTED);
    textSize(14);
    textStyle(NORMAL);

    text(diffText, x, topY + 190);
  }

  // 노크로 찍힌 발자국
  drawFootprints(side, x, getCharY(), getCharSize(), night);

  // 캐릭터
  drawCharacter(
    side === 0 ? myCharImg : friendCharImg,
    side === 0 ? myCharImgInv : friendCharImgInv,
    night,
    x,
    getCharY(),
    getCharSize(),
  );

  // 말풍선
  if (messages[side] !== "") {
    drawSpeechBubble(
      x,
      getCharY(),
      getCharSize(),
      messages[side],
      side === 0 ? 1 : -1,
      60 + side * 10,
    );
  }

  // 스위치
  let switchY = getSwitchY();

  push();
  drawSwitch(x, switchY, status, side === 0 ? 10 : 20);
  pop();

  // 스위치 아래 상태 문구
  noStroke();
  fill(INK);
  textAlign(CENTER, CENTER);
  textSize(11);
  textStyle(BOLD);

  text(
    status ? "I WANT TO TALK YOU" : "NOT NOW",
    x,
    switchY + SWITCH_H / 2 + 20,
  );

  fill(status ? GREEN : MUTED);
  textSize(13);
  textStyle(BOLD);

  text(status ? "ON" : "OFF", x, switchY + SWITCH_H / 2 + 42);

  // 말풍선 선택 메뉴
  drawMessageMenu(x, getMenuY(), messages[side], menuOpen[side], side);
}

// ------------------------------------------
// 12. 연필선 스위치
// ------------------------------------------

function drawSwitch(x, y, active, key) {
  let switchW = getSwitchW();
  let switchH = SWITCH_H;

  let left = x - switchW / 2;
  let top = y - switchH / 2;

  // 외곽선
  pencilRoundedRect(left, top, switchW, switchH, switchH / 2, key, 1.5);

  let knobSize = switchH - 16;

  let knobX = active ? left + switchW - switchH / 2 : left + switchH / 2;

  // 손잡이 원
  pencilCircle(knobX, y, knobSize, key + 10, active ? GREEN : currentBg());
}

// ------------------------------------------
// 발자국 그래픽
// ------------------------------------------

function drawFootsteps(x, y) {
  if (!knockFootprintActive) return;

  push();

  drawSingleFootprint(x - 12, y + 12, -0.2, 31);
  drawSingleFootprint(x + 12, y - 12, 0.2, 32);

  pop();
}

function drawSingleFootprint(x, y, angle, key) {
  push();

  translate(x, y);
  rotate(angle);

  noFill();
  stroke(INK);
  strokeWeight(2.8);
  strokeJoin(ROUND);

  beginShape();

  let points = [
    [0, -21],
    [7, -18],
    [10, -10],
    [9, 0],
    [6, 12],
    [3, 19],
    [0, 21],
    [-3, 19],
    [-6, 12],
    [-9, 0],
    [-10, -10],
    [-7, -18],
  ];

  // p5.js에서 지원하는 splineVertex 사용
  for (let i = 0; i < points.length; i++) {
    splineVertex(points[i][0], points[i][1]);
  }

  // 곡선이 자연스럽게 닫히도록 시작점 반복
  splineVertex(points[0][0], points[0][1]);
  splineVertex(points[1][0], points[1][1]);
  splineVertex(points[2][0], points[2][1]);

  endShape(CLOSE);

  pop();
}

// ------------------------------------------
// 13. 연필선 원
// ------------------------------------------

function pencilCircle(x, y, size, key, fillColor) {
  // 안쪽 색을 먼저 칠하고
  if (fillColor) {
    noStroke();
    fill(fillColor);
    circle(x, y, size - 2);
  }

  noFill();
  stroke(INK);
  strokeWeight(3);
  strokeJoin(ROUND);

  const N = 40;

  beginShape();

  for (let i = 0; i <= N; i++) {
    let angle = (TWO_PI * i) / N;

    let seed = key * 91 + (i % N) * 13;

    let wobble = (pseudoNoise(seed) - 0.5) * 2;

    let r = size / 2 + wobble;

    splineVertex(x + cos(angle) * r, y + sin(angle) * r);
  }

  endShape(CLOSE);
}

// ------------------------------------------
// 14. 현지 시각과 날짜
// ------------------------------------------

function getLocalTime(zone) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
}

function getLocalDate(zone) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date());
}

// ------------------------------------------
// 15. 시차
// ------------------------------------------

function getOffset(zone) {
  let now = new Date();

  let parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  let values = {};

  for (let part of parts) {
    values[part.type] = part.value;
  }

  let localUTC = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
    Number(values.hour),
    Number(values.minute),
    Number(values.second),
  );

  return Math.round((localUTC - now.getTime()) / 3600000);
}

function drawTimeDifference() {
  let difference = getOffset(friendCity) - getOffset(myCity);

  let message;

  if (difference === 0) {
    message = "SAME TIME";
  } else if (difference > 0) {
    message = `FRIEND +${difference} HOURS`;
  } else {
    message = `FRIEND -${Math.abs(difference)} HOURS`;
  }

  textAlign(CENTER, CENTER);
  textSize(10);
  textStyle(NORMAL);

  let pillW = textWidth(message) + 36;

  noStroke();
  fill(BG_NORMAL);
  rect(width / 2 - pillW / 2, height * 0.85 - 13, pillW, 26, 13);

  fill(MUTED);
  text(message, width / 2, height * 0.85);
}

// ------------------------------------------
// 16. 웹캠 버튼
// ------------------------------------------

function drawCameraButton() {
  let x = width / 2;
  let y = height * 0.91;

  // 종이색 바탕
  noStroke();
  fill(BG_NORMAL);
  rect(x - 100, y - 20, 200, 40, 5);

  pencilRoundedRect(x - 100, y - 20, 200, 40, 5, 50, 1.5);

  noStroke();
  fill(INK);

  textAlign(CENTER, CENTER);
  textSize(11);
  textStyle(BOLD);

  text("OPEN CAMERA", x, y);
}

// function drawFooter() {
//   noStroke();
//   fill(MUTED);

//   textAlign(CENTER, CENTER);
//   textSize(9);

//   text("DROP BY ANYTIME. STAY AS LONG AS YOU WANT.", width / 2, height * 0.97);
// }

// ------------------------------------------
// 17. 클릭 처리
// ------------------------------------------

function mousePressed() {
  // 사용자 선택 화면에서는 클릭을 그대로 처리
  if (screenMode === "select") {
    handleSelectScreenClick();
    return;
  }

  // 스와이프 직후에 따라오는 탭은 무시
  if (millis() < ignoreTapUntil) return;

  // 캘린더 화면
  if (screenMode === "calendar") {
    handleCalendarClick();
    return;
  }

  // 캘린더 버튼
  if (isOnCalendarButton()) {
    openCalendar();
    return;
  }

  // 홈 버튼
  if (isOnHomeButton()) {
    goHome();
    return;
  }

  // 모바일: 상대방 페이지의 KNOCK 버튼
  if (isMobile() && !cameraOpen && isOnMobileCameraButton()) {
    openCamera();
    return;
  }

  // 웹캠이 켜져 있다면 X 버튼 클릭 확인
  if (cameraOpen) {
    let size = getCamSize();
    let x = width / 2 - size / 2;
    let y = getCamCenterY() - size / 2;

    let closeX = x + size + 14;
    let closeY = y - 8;

    if (dist(mouseX, mouseY, closeX, closeY) < 22) {
      closeCamera();
      return;
    }

    // 모바일은 카메라 창이 열려 있는 동안 다른 곳은 눌리지 않게
    if (isMobile()) return;
  }

  // 말풍선 메뉴 클릭
  if (handleMessageMenuClick()) return;

  // 스위치 클릭
  let switchY = getSwitchY();
  let switchW = getSwitchW();

  for (let side = 0; side < 2; side++) {
    let ly = mouseY - getPageTop(side);

    if (
      abs(mouseX - getSideX(side)) < switchW / 2 + 15 &&
      abs(ly - switchY) < 50
    ) {
      if (dbUrl !== "" && userRole !== null && side !== userRole) return;

      if (side === 0) {
        myStatus = !myStatus;

        if (myStatus) {
          myStatusStart = Date.now();
        }
      } else {
        friendStatus = !friendStatus;

        if (friendStatus) {
          friendStatusStart = Date.now();
        }
      }

      return;
    }
  }

  // 데스크탑: 카메라 버튼
  if (!isMobile()) {
    let cameraY = height * 0.91;

    if (
      mouseX > width / 2 - 110 &&
      mouseX < width / 2 + 110 &&
      mouseY > cameraY - 25 &&
      mouseY < cameraY + 25
    ) {
      openCamera();
    }
  }
}

// ------------------------------------------
// 18. 카메라 열기
// ------------------------------------------

async function openCamera() {
  if (cameraOpen) return;

  cameraOpen = true;
  cameraMessage = "LOADING CAMERA...";
  knockWasDetected = false;

  positionCitySelects();

  try {
    camera = createCapture(VIDEO, () => {
      console.log("Camera started!");
    });

    camera.size(640, 480);
    camera.hide();

    // 웹캠 영상 데이터가 준비될 때까지 기다리기
    await waitForCameraReady();

    if (!cameraOpen) return;

    cameraMessage = "LOADING MODEL...";

    await loadKnockModel();

    if (!cameraOpen) return;

    cameraMessage = "MAKE A KNOCKING MOTION";

    predictionLoop();
  } catch (error) {
    console.error("Camera opening error:", error);

    cameraMessage = "CAMERA OR MODEL ERROR";
    cameraOpen = false;

    if (camera) {
      camera.remove();
      camera = null;
    }
  }
}

// 웹캠 영상 데이터가 준비되었는지 확인
async function waitForCameraReady() {
  const video = camera.elt;

  if (video.readyState >= 2 && video.videoWidth > 0) {
    console.log("VIDEO READY");
    return;
  }

  await new Promise((resolve, reject) => {
    video.addEventListener("loadeddata", resolve, { once: true });

    video.addEventListener(
      "error",
      () => reject(new Error("Camera video loading failed")),
      { once: true },
    );
  });

  console.log("VIDEO READY");
}

// ------------------------------------------
// 19. Teachable Machine 모델 불러오기
// ------------------------------------------

async function loadKnockModel() {
  if (model || modelLoading) return;

  modelLoading = true;

  try {
    model = await tmPose.load(
      MODEL_URL + "model.json",
      MODEL_URL + "metadata.json",
    );

    console.log("Pose model loaded!");
    cameraMessage = "MODEL READY";
  } catch (error) {
    console.error("Model loading error:", error);
    cameraMessage = "MODEL LOADING ERROR";
  } finally {
    modelLoading = false;
  }
}

// ------------------------------------------
// 20. 노크 동작 인식
// ------------------------------------------

async function predictionLoop() {
  if (predictionRunning) return;

  predictionRunning = true;

  while (cameraOpen && model) {
    try {
      // 영상 데이터가 준비되지 않았다면 이번 분석 건너뛰기
      if (
        !camera ||
        !camera.elt ||
        camera.elt.readyState < 2 ||
        camera.elt.videoWidth === 0
      ) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        continue;
      }

      // 1. 웹캠 영상에서 자세 추출
      const { pose, posenetOutput } = await model.estimatePose(
        camera.elt,
        false,
      );

      // 2. 자세 분류
      const predictions = await model.predict(posenetOutput);

      // 0.5초마다 클래스별 인식 확률 확인
      if (millis() - lastPredictionLogTime > 500) {
        console.table(
          predictions.map((p) => ({
            className: p.className,
            probability: p.probability,
          })),
        );

        lastPredictionLogTime = millis();
      }

      // 3. 오른손 / 왼손 노크 확률 가져오기
      const rightKnock = predictions.find(
        (p) => p.className === KNOCK_RIGHT_CLASS_NAME,
      );

      const leftKnock = predictions.find(
        (p) => p.className === KNOCK_LEFT_CLASS_NAME,
      );

      const rightProbability = rightKnock ? rightKnock.probability : 0;
      const leftProbability = leftKnock ? leftKnock.probability : 0;

      // 4. 노크가 인식되고 있고, 마지막 노크 효과 후 0.35초가 지났다면
      const isKnock =
        rightProbability >= KNOCK_THRESHOLD ||
        leftProbability >= KNOCK_THRESHOLD;

      if (isKnock && millis() - lastKnockTime > KNOCK_COOLDOWN) {
        lastKnockTime = millis();

        const preferredWrist =
          rightProbability >= leftProbability ? "rightWrist" : "leftWrist";

        // 파동 + 발자국 만들기
        createKnockEffects(pose, preferredWrist);
      }
    } catch (error) {
      console.error("Prediction error:", error);
      cameraMessage = "PREDICTION ERROR";
    }

    await new Promise((resolve) => setTimeout(resolve, 30));
  }

  predictionRunning = false;
}

// ------------------------------------------
// 손목 위치를 화면 좌표로 변환
// ------------------------------------------

function getHandScreenPosition(videoX, videoY) {
  let size = getCamSize();

  let x = width / 2 - size / 2;
  let y = getCamCenterY() - size / 2;

  // 원본 영상의 정사각형 크롭 영역
  let cropSize = min(camera.elt.videoWidth, camera.elt.videoHeight);
  let cropX = (camera.elt.videoWidth - cropSize) / 2;
  let cropY = (camera.elt.videoHeight - cropSize) / 2;

  // 좌우 반전까지 고려한 화면 좌표
  let screenX = x + size - ((videoX - cropX) / cropSize) * size;
  let screenY = y + ((videoY - cropY) / cropSize) * size;

  return {
    x: constrain(screenX, x, x + size),
    y: constrain(screenY, y, y + size),
  };
}

// ------------------------------------------
// 21. 노크 파동 생성
// ------------------------------------------

function addRipple() {
  // 노크가 인식되면 발자국만 활성화
  knockFootprintActive = true;

  console.log("KNOCK DETECTED - FOOTPRINT ACTIVATED");
}

// ------------------------------------------
// 22. 웹캠 화면
// ------------------------------------------

function drawCameraScreen() {
  let size = getCamSize();

  let x = width / 2 - size / 2;
  let y = getCamCenterY() - size / 2;

  // 양쪽 배경색이 달라도 보이도록
  noStroke();
  fill(BG_NORMAL);
  rect(x - 36, y - 46, size + 72, size + 86, 16);

  // 웹캠 창 배경
  noStroke();
  fill("#292821");
  rect(x - 8, y - 8, size + 16, size + 16, 8);

  // 웹캠 제목
  fill("#404040");
  textAlign(CENTER, CENTER);
  textSize(13);
  textStyle(BOLD);
  text("KNOCK KNOCK", width / 2, y - 24);

  // 웹캠 영상
  if (camera && camera.elt.readyState >= 2) {
    let cropSize = min(camera.elt.videoWidth, camera.elt.videoHeight);

    let cropX = (camera.elt.videoWidth - cropSize) / 2;
    let cropY = (camera.elt.videoHeight - cropSize) / 2;

    push();

    translate(x + size, y);
    scale(-1, 1);

    image(camera, 0, 0, size, size, cropX, cropY, cropSize, cropSize);

    pop();
  } else {
    fill("#E6E2D8");
    rect(x, y, size, size);

    fill(INK);
    textSize(11);
    text(cameraMessage, width / 2, y + size / 2);
  }

  // 손목 위치에 파동 그래픽 표시
  drawHandRipples();

  // 웹캠 테두리
  pencilRoundedRect(x, y, size, size, 2, 100, 1.5);

  // 상태 메시지
  fill(MUTED);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(9);
  text(cameraMessage, width / 2, y + size + 22);

  // X 버튼 - 웹캠 오른쪽 위 바깥쪽
  let closeX = x + size + 14;
  let closeY = y - 8;

  // 버튼 배경
  fill("#F5F3ED");
  stroke(INK);
  strokeWeight(1.5);
  circle(closeX, closeY, 30);

  // X 표시
  stroke(INK);
  strokeWeight(2.5);
  strokeCap(ROUND);

  line(closeX - 5, closeY - 5, closeX + 5, closeY + 5);
  line(closeX + 5, closeY - 5, closeX - 5, closeY + 5);
}
// ------------------------------------------
// 손목 위치의 Doodling 파동
// ------------------------------------------

function drawHandRipples() {
  for (let i = handRipples.length - 1; i >= 0; i--) {
    let ripple = handRipples[i];

    // 파동이 퍼지는 속도
    ripple.age += 1.8;

    // 세 겹의 불규칙한 선
    for (let ring = 0; ring < 3; ring++) {
      let radius = ripple.age - ring * 12;

      if (radius <= 0) continue;

      let alpha = map(ripple.age, 0, 65, 220, 0, true);

      drawDoodleRing(
        ripple.x,
        ripple.y,
        radius,
        alpha,
        ripple.seed + ring * 100,
      );
    }

    // 파동이 충분히 커지면 제거
    if (ripple.age > 65) {
      handRipples.splice(i, 1);
    }
  }
}

// ------------------------------------------
// 찌글찌글한 연필선 원
// ------------------------------------------

function drawDoodleRing(x, y, radius, alpha, key) {
  push();

  noFill();

  // 노란색 (R, G, B, 투명도)
  stroke(255, 214, 0, alpha);
  strokeWeight(5);
  strokeJoin(ROUND);

  const N = 40;

  beginShape();

  for (let i = 0; i <= N; i++) {
    let angle = (TWO_PI * i) / N;

    let wobble = (pseudoNoise(key + (i % N) * 19) - 0.5) * 4;
    let extraWobble = sin(angle * 5 + key) * 1.5;

    let r = radius + wobble + extraWobble;

    splineVertex(x + cos(angle) * r, y + sin(angle) * r);
  }

  endShape(CLOSE);

  pop();
}

// ------------------------------------------
// 25. 카메라 닫기
// ------------------------------------------

function closeCamera() {
  cameraOpen = false;
  knockWasDetected = false;

  if (camera) {
    if (camera.elt.srcObject) {
      let tracks = camera.elt.srcObject.getTracks();

      for (let track of tracks) {
        track.stop();
      }
    }

    camera.remove();
    camera = null;
  }

  positionCitySelects();

  console.log("Camera closed!");
}

// ------------------------------------------
// 26. 화면 크기 변경
// ------------------------------------------

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);

  positionCitySelects();
}

// ------------------------------------------
// 캐릭터 이미지
// ------------------------------------------

function drawCharacter(img, outlinedImg, night, x, y, maxSize) {
  if (!img) return;

  let ratio = min(maxSize / img.width, maxSize / img.height);
  let w = img.width * ratio;
  let h = img.height * ratio;

  let pale = getPaleTint();

  push();
  translate(x, y);
  imageMode(CENTER);

  // 원래 캐릭터 (오래 통화하지 않으면 파랗게)
  tint(pale);
  image(img, 0, 0, w, h);

  // 밤이 되면 흰 윤곽선 버전
  if (night > 0.01 && outlinedImg) {
    tint(red(pale), green(pale), blue(pale), 255 * night);
    image(
      outlinedImg,
      0,
      0,
      outlinedImg.width * ratio,
      outlinedImg.height * ratio,
    );
  }

  pop();
}

// ------------------------------------------
// 캐릭터 위치와 크기
// ------------------------------------------

function getSwitchY() {
  return height * 0.87;
}

// 메뉴 상자 중심 y
function getMenuY() {
  // 모바일: 목록이 위로 펼쳐지니까 아래 공간을 비워둘 필요가 없어요
  if (isMobile()) {
    return getSwitchY() - SWITCH_H / 2 - 12 - MENU_H / 2;
  }

  return (
    getSwitchY() -
    SWITCH_H / 2 -
    12 -
    MENU_H / 2 -
    messageOptions.length * MENU_STEP
  );
}

function getSwitchW() {
  return isMobile() ? getOptionW() : min(160, width * 0.17);
}

function getCharSize() {
  let topLimit = getTopY() + 200;

  // 캐릭터를 올리지 않았을 때의 발 위치
  let feetLimit = getMenuY() - MENU_H / 2 - 10;
  let fit = (feetLimit - topLimit) / (1 + CHAR_RAISE);

  // 모바일은 폭 기준으로 더 크게
  let maxByWidth = isMobile() ? width * 0.5 : width * 0.28;

  return max(80, min(maxByWidth, 340, fit));
}

// 위쪽 글자 묶음(이름, 날짜, 시계, 도시, 시차)이 시작하는 y 위치
function getTopY() {
  return max(height * 0.05, 32);
}

function getCharY() {
  let size = getCharSize();
  let feet = getMenuY() - MENU_H / 2 - 10 - size * CHAR_RAISE;

  return feet - size / 2;
}

// 지금 배경색
function currentBg() {
  return getSideBg(currentSide);
}

// ------------------------------------------
// 말풍선
// ------------------------------------------

// dir: 1이면 캐릭터의 오른쪽, -1이면 캐릭터의 왼쪽에.
// dir: 1이면 캐릭터의 오른쪽, -1이면 캐릭터의 왼쪽 (모바일은 캐릭터 위쪽)
function drawSpeechBubble(charX, charY, charSize, msg, dir, key) {
  push();

  let savedInk = INK;
  INK = INK_DAY;

  let side = dir === 1 ? 0 : 1;
  let fontSize = 16 * (fontFor(msg) === FONT_KO ? KO_SCALE : 1);
  let bubbleStyle = fontFor(msg) === FONT_KO ? NORMAL : BOLD;
  let lineH = fontSize * 1.5;
  let padX = 18;
  let padY = 14;

  textFont(fontFor(msg));
  textSize(fontSize);
  textStyle(bubbleStyle);

  // 말풍선이 가질 수 있는 최대 폭
  let panelLeft = isMobile() ? 0 : side === 0 ? 0 : width / 2;
  let panelRight = isMobile() ? width : side === 0 ? width / 2 : width;
  let startX = charX + dir * (charSize / 2 + 14);
  let maxW;

  if (isMobile()) {
    maxW = min(width - 48, 320);
  } else {
    let available =
      dir === 1 ? panelRight - 12 - startX : startX - panelLeft - 12;

    maxW = constrain(available, 150, 280);
  }

  // 줄바꿈
  let lines = wrapText(msg, maxW - padX * 2);

  let textW = 0;

  for (let l of lines) {
    textW = max(textW, textWidth(l));
  }

  let w = max(70, textW + padX * 2);
  let h = lines.length * lineH + padY * 2;

  let cx, cy;

  if (isMobile()) {
    // 캐릭터 머리 위 (위쪽 글자들을 가리지 않게 아래로 눌러요)
    cx = constrain(charX, w / 2 + 8, width - w / 2 - 8);

    let bottom = max(charY - charSize / 2 - 24, getTopY() + 200 + h);

    cy = bottom - h / 2;
  } else {
    cx = constrain(
      startX + dir * (w / 2),
      panelLeft + w / 2 + 8,
      panelRight - w / 2 - 8,
    );
    cy = charY - charSize * 0.3;
  }

  let left = cx - w / 2;
  let top = cy - h / 2;
  let radius = min(20, h / 2);

  // 말풍선 안쪽 색 + 연필 테두리
  noStroke();
  fill(BUBBLE_BG);
  rect(left, top, w, h, radius);

  pencilRoundedRect(left, top, w, h, radius, key, 1.5);

  // 꼬리
  noStroke();
  fill(BUBBLE_BG);

  if (isMobile()) {
    // 아래쪽 캐릭터를 향한 꼬리
    let tx = constrain(charX, left + 28, left + w - 28);
    let by = top + h;

    triangle(tx - 8, by - 2, tx + 8, by - 2, tx, by + 14);
    pencilLine(tx - 8, by, tx, by + 14, key + 1, 1.4);
    pencilLine(tx, by + 14, tx + 8, by, key + 2, 1.4);
  } else {
    // 옆의 캐릭터를 향한 꼬리
    let edgeX = cx - (dir * w) / 2;
    let tipX = edgeX - dir * 16;

    triangle(edgeX + dir * 2, cy - 8, tipX, cy + 4, edgeX + dir * 2, cy + 12);
    pencilLine(edgeX, cy - 8, tipX, cy + 4, key + 1, 1.4);
    pencilLine(tipX, cy + 4, edgeX, cy + 12, key + 2, 1.4);
  }

  // 글자
  noStroke();
  fill(INK);
  textAlign(CENTER, CENTER);
  textStyle(bubbleStyle);
  textSize(fontSize);

  for (let i = 0; i < lines.length; i++) {
    text(lines[i], cx, top + padY + lineH * (i + 0.5));
  }

  INK = savedInk;

  pop();
}

// ------------------------------------------
// 말풍선 선택 메뉴
// ------------------------------------------

function drawMessageMenu(x, y, selected, isOpen, side) {
  push();

  let bg = currentBg();
  let optW = getOptionW();

  // 닫힌 상태의 상자
  noStroke();
  fill(bg);
  rect(x - MENU_W / 2, y - MENU_H / 2, MENU_W, MENU_H, MENU_H / 2);

  pencilRoundedRect(
    x - MENU_W / 2,
    y - MENU_H / 2,
    MENU_W,
    MENU_H,
    MENU_H / 2,
    300 + side,
    1.5,
  );

  // 문구를 고른 뒤에는 남은 시간을 보여줘요
  let label = selected === "" ? "SELECT" : getRemainingText(side);

  noStroke();
  fill(INK);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  fitTextSize(label, MENU_W - 70, MENU_FONT);

  text(label, x - 12, y);

  // 오른쪽 작은 화살표 (펼쳐지는 방향에 맞춰 뒤집혀요)
  let ax = x + MENU_W / 2 - 33;
  let pointsDown = isMobile() ? isOpen : !isOpen;

  if (pointsDown) {
    triangle(ax - 9, y - 4.5, ax + 9, y - 4.5, ax, y + 6);
  } else {
    triangle(ax - 9, y + 4.5, ax + 9, y + 4.5, ax, y - 6);
  }

  // 펼쳐진 옵션들
  if (isOpen) {
    for (let i = 0; i < messageOptions.length; i++) {
      let oy = getOptionY(y, i);

      noStroke();
      fill(bg);
      rect(x - optW / 2, oy - MENU_H / 2, optW, MENU_H, MENU_H / 2);

      pencilRoundedRect(
        x - optW / 2,
        oy - MENU_H / 2,
        optW,
        MENU_H,
        MENU_H / 2,
        310 + side * 10 + i,
        1.3,
      );

      let optLabel = getOptionLabel(messageOptions[i], side);

      noStroke();
      fill(INK);
      textAlign(CENTER, CENTER);
      textStyle(BOLD);
      fitTextSize(optLabel, optW - 36, 15);

      text(optLabel, x, oy);
    }
  }

  pop();
}

// ------------------------------------------
// 메뉴 클릭 처리
// ------------------------------------------

function handleMessageMenuClick() {
  let menuY = getMenuY();
  let optW = getOptionW();

  for (let side = 0; side < 2; side++) {
    if (dbUrl !== "" && userRole !== null && side !== userRole) continue;

    let x = getSideX(side);
    let ly = mouseY - getPageTop(side);

    // 펼쳐져 있으면 옵션 클릭 확인
    if (menuOpen[side]) {
      for (let i = 0; i < messageOptions.length; i++) {
        let oy = getOptionY(menuY, i);

        if (abs(mouseX - x) < optW / 2 && abs(ly - oy) < MENU_H / 2) {
          menuOpen[side] = false;
          chooseMessage(side, i);
          return true;
        }
      }
    }

    // 상자 클릭 → 펼치기 / 접기
    if (abs(mouseX - x) < MENU_W / 2 && abs(ly - menuY) < MENU_H / 2) {
      menuOpen[side] = !menuOpen[side];
      menuOpen[1 - side] = false;
      return true;
    }
  }

  // 다른 곳을 눌렀는데 메뉴가 열려 있었다면 닫기만.
  if (menuOpen[0] || menuOpen[1]) {
    menuOpen = [false, false];
    return true;
  }

  return false;
}

// ------------------------------------------
// 사용자 선택 화면
// ------------------------------------------
// 첫 화면의 위치 계산
function getSelectLayout() {
  let d = min(200, width * (isMobile() ? 0.38 : 0.2), height * 0.26); // 원 지름
  let gap = isMobile() ? 30 : 50; // 두 원 사이 간격

  return {
    d: d,
    cy: height * 0.4, // 원의 세로 중심
    xs: [width / 2 - d / 2 - gap / 2, width / 2 + d / 2 + gap / 2],
    cityLabelY: height * 0.62,
    cityY: height * 0.62 + 36, // 도시 메뉴 중심
    okY: height * 0.8,
  };
}

function isOnOkButton(L) {
  return abs(mouseX - width / 2) < OK_W / 2 && abs(mouseY - L.okY) < OK_H / 2;
}

function drawSelectScreen() {
  background(BG_NORMAL);

  let L = getSelectLayout();

  noStroke();
  fill(INK_DAY);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(min(40, width * 0.06));
  text("USER'S INFORMATION", width / 2, height * 0.12);

  fill(MUTED_DAY);
  textStyle(NORMAL);
  textSize(12);
  text("WHO ARE YOU?", width / 2, height * 0.12 + 44);

  let anyHover = false;

  // 이름 원 두 개
  for (let i = 0; i < 2; i++) {
    let hover = dist(mouseX, mouseY, L.xs[i], L.cy) < L.d / 2;
    let selected = selectedRole === i;

    if (hover) anyHover = true;

    // 고른 원은 노란색, 마우스를 올린 원은 살짝 어두운 색
    let fillColor = selected ? BG_BOTH_ON : hover ? "#EAE7DC" : BG_NORMAL;

    pencilCircle(L.xs[i], L.cy, L.d, 400 + i, fillColor);

    noStroke();
    fill(INK_DAY);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(L.d * 0.115);
    text(i === 0 ? "SEONGYOON" : "HEESEO", L.xs[i], L.cy);
  }

  // 도시 메뉴 안내 글자)
  noStroke();
  fill(MUTED_DAY);
  textStyle(NORMAL);
  textSize(12);
  textAlign(CENTER, CENTER);
  text("WHERE ARE YOU?", width / 2, L.cityLabelY);

  // OK 버튼
  let enabled = selectedRole !== null;
  let okHover = enabled && isOnOkButton(L);

  if (okHover) anyHover = true;

  push();
  drawingContext.globalAlpha = enabled ? 1 : 0.35;

  noStroke();
  fill(okHover ? BG_BOTH_ON : BG_NORMAL);
  rect(width / 2 - OK_W / 2, L.okY - OK_H / 2, OK_W, OK_H, OK_H / 2);

  pencilRoundedRect(
    width / 2 - OK_W / 2,
    L.okY - OK_H / 2,
    OK_W,
    OK_H,
    OK_H / 2,
    420,
    1.5,
  );

  noStroke();
  fill(INK_DAY);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(14);
  text("OK", width / 2, L.okY);
  pop();

  cursor(anyHover ? HAND : ARROW);

  noStroke();
  fill(MUTED_DAY);
  textAlign(CENTER, CENTER);
  textStyle(NORMAL);
  textSize(10);
  text("REFRESH THE PAGE TO CHANGE", width / 2, height * 0.93);
}

function handleSelectScreenClick() {
  let L = getSelectLayout();

  // 이름 원 클릭
  for (let i = 0; i < 2; i++) {
    if (dist(mouseX, mouseY, L.xs[i], L.cy) < L.d / 2) {
      selectedRole = i;
      return;
    }
  }

  // OK 버튼 클릭 (이름을 골랐을 때만)
  if (selectedRole !== null && isOnOkButton(L)) {
    userRole = selectedRole;
    let chosenCity = citySelect.value();

    if (userRole === 0) {
      myCity = chosenCity;
      friendCity = FRIEND_DEFAULT_CITY;
    } else {
      friendCity = chosenCity;
      myCity = MY_DEFAULT_CITY;
    }

    screenMode = "main";
    pageIndex = 0;
    scrollPos = 0;
    cursor(ARROW);
    positionCitySelects();
  }
}

// ------------------------------------------
// 노크 효과 (파동 + 발자국)
// ------------------------------------------

// 발자국이 생길 쪽: 내가 노크하면 친구(1), 친구가 노크하면 나(0)
function getKnockTargetSide() {
  return userRole === 0 ? 1 : 0;
}

function createKnockEffects(pose, preferredWrist) {
  // 발자국은 노크가 인식될 때마다 하나씩 생성
  addFootprint(getKnockTargetSide());

  // 파동은 RIPPLE_EVERY번 인식될 때마다 하나씩 생성
  knockCount++;

  if (knockCount < RIPPLE_EVERY) return;

  knockCount = 0;

  // 인식된 손의 손목을 찾고, 안 보이면 반대쪽 손목도 확인
  let order =
    preferredWrist === "rightWrist"
      ? ["rightWrist", "leftWrist"]
      : ["leftWrist", "rightWrist"];

  let wrist = null;

  if (pose && pose.keypoints) {
    for (let name of order) {
      let point = pose.keypoints.find((k) => k.part === name);

      if (point && point.score > 0.1) {
        wrist = point;
        break;
      }
    }
  }

  // 손목을 못 찾으면 웹캠 창 가운데에 파동 생성
  let position = wrist
    ? getHandScreenPosition(wrist.position.x, wrist.position.y)
    : { x: width / 2, y: getCamCenterY() };

  handRipples.push({
    x: position.x,
    y: position.y,
    age: 0,
    seed: Date.now() % 10000,
  });
}

// ------------------------------------------
// 발자국
// ------------------------------------------

function addFootprint(side) {
  let list = footprints[side];
  let aspect = footprintImg ? footprintImg.height / footprintImg.width : 1.3;

  // 최대 개수에 도달했으면 가장 오래된 것부터 삭제
  while (list.length >= MAX_FOOTPRINTS) {
    list.shift();
  }

  // 겹치지 않는 자리를 찾을 때까지 반복
  while (true) {
    for (let attempt = 0; attempt < 40; attempt++) {
      let fp = {
        dir: random() < 0.5 ? -1 : 1, // -1 = 캐릭터 왼쪽, 1 = 캐릭터 오른쪽
        dx: random(FOOTPRINT_NEAR, FOOTPRINT_FAR), // 캐릭터에서 떨어진 거리
        dy: random(FOOTPRINT_Y_MIN, FOOTPRINT_Y_MAX), // 캐릭터 기준 위아래 위치
        angle: random(TWO_PI), // 회전 각도
        size: random(0.22, 0.3), // 캐릭터 크기 대비 발자국 크기
      };

      if (!overlapsAny(fp, list, aspect)) {
        list.push(fp);
        return;
      }
    }

    // 자리가 없으면 가장 오래된 발자국을 지우고 다시 찾기
    list.shift();
  }
}

// 발자국이 차지하는 반지름 (캐릭터 크기 대비)
function footprintRadius(fp, aspect) {
  return fp.size * aspect * FOOTPRINT_SPACING;
}

// 이미 찍힌 발자국들과 겹치는지 확인
function overlapsAny(fp, list, aspect) {
  let x1 = fp.dir * fp.dx;
  let y1 = fp.dy;

  for (let other of list) {
    let x2 = other.dir * other.dx;
    let y2 = other.dy;

    let minDist = footprintRadius(fp, aspect) + footprintRadius(other, aspect);

    if (dist(x1, y1, x2, y2) < minDist) {
      return true;
    }
  }

  return false;
}

function drawFootprints(side, charX, charY, charSize, night) {
  if (!footprintImg) return;

  let panelLeft = isMobile() ? 0 : side === 0 ? 0 : width / 2;
  let panelRight = isMobile() ? width : side === 0 ? width / 2 : width;

  for (let fp of footprints[side]) {
    let w = charSize * fp.size;
    let h = (w * footprintImg.height) / footprintImg.width;

    let px = charX + fp.dir * charSize * fp.dx;
    let py = charY + charSize * fp.dy;

    // 화면 가운데 선을 넘지 않게
    px = constrain(px, panelLeft + w / 2, panelRight - w / 2);

    push();
    translate(px, py);
    rotate(fp.angle);
    drawThemedImage(
      footprintImg,
      footprintImgInv,
      night,
      w,
      h,
      255 * FOOTPRINT_OPACITY,
    );
    pop();
  }
}

// ------------------------------------------
// 현지 시각 (AM/PM)
// ------------------------------------------

function getLocalTimeParts(zone) {
  let parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date());

  let v = {};

  for (let p of parts) {
    v[p.type] = p.value;
  }

  return {
    time: v.hour + ":" + v.minute,
    period: (v.dayPeriod || "").toUpperCase(),
  };
}

// 현지 시각을 숫자로
function getLocalHourFloat(zone) {
  let parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());

  let v = {};

  for (let p of parts) {
    v[p.type] = p.value;
  }

  return Number(v.hour) + Number(v.minute) / 60;
}

// 큰 시계 + 작은 AM/PM
function drawClock(x, y, zone) {
  let t = getLocalTimeParts(zone);

  let timeSize = isMobile() ? min(46, width * 0.12) : min(42, width * 0.065);
  let periodSize = timeSize * 0.4;

  noStroke();
  fill(INK);
  textStyle(NORMAL);

  textSize(timeSize);
  let timeW = textWidth(t.time);

  textSize(periodSize);
  let periodW = textWidth(t.period);

  let gap = 8;
  let startX = x - (timeW + gap + periodW) / 2;
  let baseY = y + timeSize * 0.35;

  textAlign(LEFT, BASELINE);

  textSize(timeSize);
  text(t.time, startX, baseY);

  textSize(periodSize);
  text(t.period, startX + timeW + gap, baseY);
}

// ------------------------------------------
// 낮 / 밤
// ------------------------------------------

// 0 = 완전한 낮, 1 = 완전한 밤 (해 뜰 때와 질 때는 중간값)
function getNightAmount(zone) {
  let h = getLocalHourFloat(zone);

  // 해 뜰 때: 밤 → 낮
  if (h >= SUNRISE_HOUR - TWILIGHT && h < SUNRISE_HOUR + TWILIGHT) {
    return map(h, SUNRISE_HOUR - TWILIGHT, SUNRISE_HOUR + TWILIGHT, 1, 0);
  }

  // 해 질 때: 낮 → 밤
  if (h >= SUNSET_HOUR - TWILIGHT && h < SUNSET_HOUR + TWILIGHT) {
    return map(h, SUNSET_HOUR - TWILIGHT, SUNSET_HOUR + TWILIGHT, 0, 1);
  }

  // 낮
  if (h >= SUNRISE_HOUR + TWILIGHT && h < SUNSET_HOUR - TWILIGHT) {
    return 0;
  }

  // 밤
  return 1;
}

// side: 0 = 내 쪽, 1 = 친구 쪽
// side: 0 = 내 쪽, 1 = 친구 쪽
function getNight(side) {
  let night = getNightAmount(side === 0 ? myCity : friendCity);

  // 둘 다 켜지면 낮 색(진한 글자)으로 서서히 전환
  return night * (1 - bothOnBlend);
}

// 글자색과 선 색을 낮/밤에 맞춰 변환
function applyTheme(night) {
  INK = lerpColor(color(INK_DAY), color(INK_NIGHT), night);
  MUTED = lerpColor(color(MUTED_DAY), color(MUTED_NIGHT), night);
}

// 이 쪽의 배경색
function getSideBg(side) {
  let night = getNightAmount(side === 0 ? myCity : friendCity);

  // 낮 / 밤 배경
  let base = lerpColor(color(BG_NORMAL), color(BG_NIGHT), night);

  // 둘 다 켜졌으면 낮밤 상관없이 노란색 하나로
  return lerpColor(base, color(BG_BOTH_ON), bothOnBlend);
}

// p5 색 → CSS 색 글자
function toCss(c) {
  return (
    "rgb(" + round(red(c)) + "," + round(green(c)) + "," + round(blue(c)) + ")"
  );
}

// 도시 선택 메뉴(HTML)의 글자색도 낮/밤에 맞게 변환
function updateSelectColors() {
  let selects = [mySelect, friendSelect];

  for (let side = 0; side < 2; side++) {
    let c = toCss(lerpColor(color(INK_DAY), color(INK_NIGHT), getNight(side)));

    selects[side].style("color", c);
    selects[side].style("border-bottom", "1px solid " + c);
  }
}

// ------------------------------------------
// 색상 반전 이미지
// ------------------------------------------

// 투명한 부분은 그대로 두고, 색만 반전한 사본 생성
function makeInvertedImage(img) {
  let inv = img.get();

  inv.loadPixels();

  for (let i = 0; i < inv.pixels.length; i += 4) {
    inv.pixels[i] = 255 - inv.pixels[i];
    inv.pixels[i + 1] = 255 - inv.pixels[i + 1];
    inv.pixels[i + 2] = 255 - inv.pixels[i + 2];
  }

  inv.updatePixels();

  return inv;
}

// (0, 0)을 중심으로 낮 이미지와 밤 이미지를 겹쳐 그리기 (전환될 땐 서서히)
function drawThemedImage(dayImg, nightImg, night, w, h, alpha = 255) {
  imageMode(CENTER);

  if (night < 0.99) {
    tint(255, alpha * (1 - night));
    image(dayImg, 0, 0, w, h);
  }

  if (night > 0.01) {
    tint(255, alpha * night);
    image(nightImg, 0, 0, w, h);
  }
}

// ------------------------------------------
// 흰 윤곽선 이미지
// ------------------------------------------

// 캐릭터 모양을 따라 흰 테두리를 두른 이미지
function makeOutlinedImage(img) {
  let t = max(2, round(max(img.width, img.height) * OUTLINE_THICKNESS));
  let pad = t + 2;

  // 1. 투명한 부분은 그대로 두고, 색만 전부 흰색으로 바꾼 실루엣
  let white = img.get();

  white.loadPixels();

  for (let i = 0; i < white.pixels.length; i += 4) {
    white.pixels[i] = 255;
    white.pixels[i + 1] = 255;
    white.pixels[i + 2] = 255;
  }

  white.updatePixels();

  // 2. 실루엣을 사방으로 조금씩 옮겨 겹쳐 그려서 두꺼운 흰 테두리 생성
  let g = createGraphics(img.width + pad * 2, img.height + pad * 2);
  g.pixelDensity(1);
  g.clear();

  for (let i = 0; i < 32; i++) {
    let a = (TWO_PI * i) / 32;
    g.image(white, pad + cos(a) * t, pad + sin(a) * t);
  }

  for (let i = 0; i < 20; i++) {
    let a = (TWO_PI * i) / 20;
    g.image(white, pad + cos(a) * t * 0.5, pad + sin(a) * t * 0.5);
  }
  g.image(img, pad, pad);

  return g;
}

// ------------------------------------------
// 둘 다 ON일 때 노란 배경으로 서서히 전환
// ------------------------------------------

function updateBothOnBlend() {
  let target = myStatus && friendStatus ? 1 : 0;

  bothOnBlend = lerp(bothOnBlend, target, 0.12);

  if (abs(target - bothOnBlend) < 0.005) {
    bothOnBlend = target;
  }
}

// ------------------------------------------
// 도시 이름, 한국 시간과의 시차
// ------------------------------------------

function getCityName(zone) {
  let city = cityOptions.find((c) => c.zone === zone);

  return city ? city.name : zone;
}

// 한국이면 "" (표시 안 함), 그 외에는 한국 기준 시차 문구
function getKoreaDiffText(zone) {
  if (zone === KOREA_ZONE) return "";

  let diff = getOffset(zone) - getOffset(KOREA_ZONE);

  if (diff === 0) return "SAME AS KOREA";

  let hours = abs(diff) === 1 ? "HOUR" : "HOURS";

  return "KOREA " + (diff > 0 ? "+" : "-") + abs(diff) + " " + hours;
}

// ------------------------------------------
// 홈 버튼 (우측 상단)
// ------------------------------------------

function getHomeButton() {
  return { x: width - 24 - 76, y: 24, w: 76, h: 34 };
}

function drawHomeButton() {
  let b = getHomeButton();

  noStroke();
  fill(BG_NORMAL);
  rect(b.x, b.y, b.w, b.h, b.h / 2);

  pencilRoundedRect(b.x, b.y, b.w, b.h, b.h / 2, 500, 1.5);

  noStroke();
  fill(INK_DAY);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(12);
  text("HOME", b.x + b.w / 2, b.y + b.h / 2);
}

function isOnHomeButton() {
  let b = getHomeButton();

  return (
    mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h
  );
}

// 첫 화면으로 돌아가기
function goHome() {
  if (cameraOpen) closeCamera();

  menuOpen = [false, false];

  selectedRole = userRole;
  citySelect.selected(userRole === 1 ? friendCity : myCity);

  screenMode = "select";
  positionCitySelects();
}

// ------------------------------------------
// 캘린더 (통화 기록)
// ------------------------------------------

function readSavedDbUrl() {
  try {
    return localStorage.getItem("doorsOpenDbUrl") || "";
  } catch (e) {
    return "";
  }
}

function saveLocalRecords() {
  try {
    localStorage.setItem("doorsOpenCalls", JSON.stringify(callRecords));
  } catch (e) {}
}

async function loadCallRecords() {
  // 링크가 없으면 이 브라우저에만 저장해요
  if (dbUrl === "") {
    try {
      callRecords = JSON.parse(localStorage.getItem("doorsOpenCalls") || "[]");
    } catch (e) {
      callRecords = [];
    }

    callsLoaded = true;
    callsError = false;
    return;
  }

  try {
    let res = await fetch(dbUrl + ".json");

    if (!res.ok) throw new Error("HTTP " + res.status);

    let data = await res.json();

    callRecords = data
      ? Object.entries(data)
          .filter(
            (e) =>
              e[1] &&
              typeof e[1].date === "string" &&
              typeof e[1].minutes === "number",
          )
          .map(([id, r]) => ({ id: id, date: r.date, minutes: r.minutes }))
      : [];

    callsLoaded = true;
    callsError = false;
  } catch (e) {
    console.error("Call records load error:", e);
    callsError = true;
  }
}

async function addCallRecord(date, minutes) {
  if (dbUrl === "") {
    callRecords.push({
      id: Date.now() + "-" + floor(random(1000)),
      date: date,
      minutes: minutes,
    });

    saveLocalRecords();
    return;
  }

  try {
    let res = await fetch(dbUrl + ".json", {
      method: "POST",
      body: JSON.stringify({ date: date, minutes: minutes }),
    });

    if (!res.ok) throw new Error("HTTP " + res.status);

    await loadCallRecords();
  } catch (e) {
    console.error("Call records save error:", e);
    callsError = true;
  }
}

async function deleteCallRecord(id) {
  callRecords = callRecords.filter((r) => r.id !== id);

  if (dbUrl === "") {
    saveLocalRecords();
    return;
  }

  try {
    let res = await fetch(dbUrl + "/" + id + ".json", {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("HTTP " + res.status);

    await loadCallRecords();
  } catch (e) {
    console.error("Call records delete error:", e);
    callsError = true;
  }
}

// ---------- LINK 버튼 ----------

function getSyncButton() {
  return { x: 24, y: 24, w: 110, h: 34 };
}

function showSyncMessage(msg) {
  syncMessage = msg;
  syncMessageUntil = millis() + 2500;
}

function connectShare() {
  let input = window.prompt(
    "Paste the shared link here.\n(Leave it empty to stop sharing and keep records on this device only)",
    dbUrl,
  );

  if (input === null) return;

  input = input.trim().replace(/\/+$/, "");

  // https://주소/rooms/비밀문자열 형태인지 확인
  if (
    input !== "" &&
    (!input.startsWith("https://") || input.split("/").length < 5)
  ) {
    showSyncMessage("INVALID LINK - ADD /rooms/SECRET AT THE END");
    return;
  }

  try {
    localStorage.setItem("doorsOpenDbUrl", input);
  } catch (e) {}

  dbUrl = input;
  callRecords = [];
  callsLoaded = false;
  loadCallRecords();

  showSyncMessage(input === "" ? "SHARING OFF" : "LINKED!");
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function makeDateKey(y, m, d) {
  return y + "-" + pad2(m + 1) + "-" + pad2(d);
}

function getTodayKey() {
  let t = new Date();
  return makeDateKey(t.getFullYear(), t.getMonth(), t.getDate());
}

function formatDateLabel(key) {
  let p = key.split("-");
  return (
    MONTH_NAMES[Number(p[1]) - 1].slice(0, 3) + " " + Number(p[2]) + ", " + p[0]
  );
}

function durationLabel(minutes) {
  let o = durationOptions.find((o) => o.minutes === minutes);
  return o ? o.label : minutes + " MIN";
}

function recordsOn(key) {
  return callRecords.filter((r) => r.date === key);
}

// 마지막 통화 후 지난 일수 (기록이 없으면 null)
function daysSinceLastCall() {
  if (callRecords.length === 0) return null;

  let latest = callRecords
    .map((r) => r.date)
    .sort()
    .pop();

  let today = new Date();
  today.setHours(0, 0, 0, 0);

  let last = new Date(latest + "T00:00:00");

  return Math.round((today - last) / 86400000);
}

function needsCallAlert() {
  if (!callsLoaded) return false;

  let d = daysSinceLastCall();
  return d === null || d >= CALL_ALERT_DAYS;
}

function getLastCallText() {
  let d = daysSinceLastCall();

  if (d === null) return "NO CALLS LOGGED YET";
  if (d <= 0) return "LAST CALL: TODAY";
  if (d === 1) return "LAST CALL: YESTERDAY";

  return "LAST CALL: " + d + " DAYS AGO";
}

function mouseInRect(x, y, w, h) {
  return mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;
}

// 알약 모양 버튼 (x, y = 왼쪽 위)
function drawPillButton(
  x,
  y,
  w,
  h,
  label,
  key,
  fillColor,
  enabled = true,
  textSz = 12,
) {
  push();
  drawingContext.globalAlpha = enabled ? 1 : 0.35;

  noStroke();
  fill(fillColor);
  rect(x, y, w, h, h / 2);

  pencilRoundedRect(x, y, w, h, h / 2, key, 1.5);

  noStroke();
  fill(INK_DAY);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(textSz);
  text(label, x + w / 2, y + h / 2);
  pop();
}

// ---------- 메인 화면의 캘린더 버튼 ----------

function getCalendarButton() {
  let h = getHomeButton();
  return { x: h.x, y: h.y + h.h + 10, w: h.w, h: h.h };
}

function isOnCalendarButton() {
  let b = getCalendarButton();
  return mouseInRect(b.x, b.y, b.w, b.h);
}

function drawCalendarButton() {
  let b = getCalendarButton();

  drawPillButton(b.x, b.y, b.w, b.h, "CALENDAR", 510, BG_NORMAL);

  // 일주일 이상 통화를 안 했으면 빨간 점
  if (needsCallAlert()) {
    push();
    stroke(BG_NORMAL);
    strokeWeight(3);
    fill("#E5322D");
    circle(b.x + b.w - 6, b.y + 3, 14);
    pop();
  }
}

function openCalendar() {
  if (cameraOpen) closeCamera();

  let t = new Date();
  calYear = t.getFullYear();
  calMonth = t.getMonth();

  selectedDateKey = getTodayKey();
  selectedDuration = null;
  menuOpen = [false, false];

  screenMode = "calendar";
}

// ---------- 캘린더 화면 ----------

function getDayCenter(L, firstDay, day) {
  let index = firstDay + day - 1;

  return {
    x: L.calX + (index % 7) * L.cell + L.cell / 2,
    y: L.gridY + floor(index / 7) * L.rowH + L.rowH / 2,
  };
}

function getCalLayout() {
  let L = {};

  if (isMobile()) {
    // 모바일: 캘린더가 위, 통화 시간 옵션이 아래
    let pad = 16;
    let calW = width - pad * 2;
    let cell = calW / 7;

    L.titleY = 96;
    L.calX = pad;
    L.calW = calW;
    L.cell = cell;
    L.monthY = 146;
    L.weekY = 178;
    L.gridY = 196;
    L.rowH = constrain((height - L.gridY - 330) / 6, 34, min(cell, 44));

    let gridEnd = L.gridY + 6 * L.rowH;

    L.dateX = width / 2;
    L.dateY = gridEnd + 26;
    L.hintX = width / 2;
    L.hintY = gridEnd + 50;

    // 옵션은 2열로 배치 (홀수 개면 마지막 하나는 가운데)
    let gap = 10;
    let bw = (calW - gap) / 2;
    let bh = 38;
    let step = 46;
    let optY = gridEnd + 64;
    let n = durationOptions.length;

    L.opts = durationOptions.map((o, i) => {
      let isLastSingle = i === n - 1 && n % 2 === 1;

      return {
        x: isLastSingle ? pad + (calW - bw) / 2 : pad + (i % 2) * (bw + gap),
        y: optY + floor(i / 2) * step,
        w: bw,
        h: bh,
      };
    });

    let saveY = optY + ceil(n / 2) * step + 4;

    L.save = { x: pad, y: saveY, w: calW, h: 44 };
    L.savedX = width / 2;
    L.savedY = saveY + 58;
    L.listX = pad;
    L.listW = calW;
    L.listY = saveY + 80;
  } else {
    // 데스크탑: 캘린더 왼쪽, 옵션 오른쪽
    let W = min(width * 0.9, 1000);
    let left = (width - W) / 2;
    let calW = W * 0.6;
    let cell = calW / 7;
    let gridY = 215;
    let panelX = left + calW + W * 0.06;
    let panelW = min(W * 0.34, 280);
    let saveY = gridY + durationOptions.length * PILL_STEP + 10;

    L.titleY = 44;
    L.calX = left;
    L.calW = calW;
    L.cell = cell;
    L.monthY = 150;
    L.weekY = 193;
    L.gridY = gridY;
    L.rowH = max(40, min(cell, (height - gridY - 40) / 6));

    L.dateX = panelX + panelW / 2;
    L.dateY = L.monthY;
    L.hintX = panelX + panelW / 2;
    L.hintY = L.weekY;

    L.opts = durationOptions.map((o, i) => ({
      x: panelX,
      y: gridY + i * PILL_STEP,
      w: panelW,
      h: PILL_H,
    }));

    L.save = { x: panelX, y: saveY, w: panelW, h: 44 };
    L.savedX = panelX + panelW / 2;
    L.savedY = saveY + 62;
    L.listX = panelX;
    L.listW = panelW;
    L.listY = saveY + 100;
  }

  return L;
}

function drawCalendarScreen() {
  background(BG_NORMAL);
  applyTheme(0);

  let L = getCalLayout();
  let todayKey = getTodayKey();
  let firstDay = new Date(calYear, calMonth, 1).getDay();
  let daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  noStroke();
  textAlign(CENTER, CENTER);

  // 제목
  fill(INK);
  textStyle(BOLD);
  textSize(26);
  text("CALL CALENDAR", width / 2, L.titleY);

  // 월 이동
  fill(INK);
  textStyle(BOLD);
  textSize(22);
  text("<", L.calX + 24, L.monthY);
  text(">", L.calX + L.calW - 24, L.monthY);

  textSize(18);
  text(MONTH_NAMES[calMonth] + " " + calYear, L.calX + L.calW / 2, L.monthY);

  // 요일
  fill(MUTED);
  textStyle(NORMAL);
  textSize(11);

  let weekdays = ["S", "M", "T", "W", "T", "F", "S"];

  for (let i = 0; i < 7; i++) {
    text(weekdays[i], L.calX + i * L.cell + L.cell / 2, L.weekY);
  }

  // 날짜
  for (let day = 1; day <= daysInMonth; day++) {
    let key = makeDateKey(calYear, calMonth, day);
    let c = getDayCenter(L, firstDay, day);
    let isFuture = key > todayKey;
    let size = min(L.cell, L.rowH) * 0.82;

    if (key === selectedDateKey) {
      pencilCircle(c.x, c.y, size, 600 + day, BG_BOTH_ON);
    }

    noStroke();
    fill(isFuture ? MUTED : INK);
    textAlign(CENTER, CENTER);
    textStyle(key === todayKey ? BOLD : NORMAL);
    textSize(16);
    text(String(day), c.x, c.y - 3);

    // 통화 기록이 있으면 작은 점 (최대 3개)
    let n = min(recordsOn(key).length, 3);

    fill(INK);

    for (let k = 0; k < n; k++) {
      circle(c.x + (k - (n - 1) / 2) * 8, c.y + size * 0.3, 5);
    }
  }

  // ----- 기록 패널 (선택한 날짜, 통화 시간 옵션, SAVE, 기록 목록) -----
  noStroke();
  textAlign(CENTER, CENTER);

  fill(INK);
  textStyle(BOLD);
  textSize(18);
  text(
    selectedDateKey ? formatDateLabel(selectedDateKey) : "SELECT A DATE",
    L.dateX,
    L.dateY,
  );

  fill(MUTED);
  textStyle(NORMAL);
  textSize(11);
  text("HOW LONG?", L.hintX, L.hintY);

  for (let i = 0; i < durationOptions.length; i++) {
    let o = durationOptions[i];
    let r = L.opts[i];

    drawPillButton(
      r.x,
      r.y,
      r.w,
      r.h,
      o.label,
      700 + i,
      selectedDuration === o.minutes ? BG_BOTH_ON : BG_NORMAL,
    );
  }

  let canSave = selectedDateKey !== "" && selectedDuration !== null;

  drawPillButton(
    L.save.x,
    L.save.y,
    L.save.w,
    L.save.h,
    "SAVE",
    720,
    canSave ? BG_BOTH_ON : BG_NORMAL,
    canSave,
    14,
  );

  if (millis() < savedUntil) {
    noStroke();
    fill(INK);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(12);
    text("SAVED!", L.savedX, L.savedY);
  }

  // 선택한 날짜의 기록 목록
  let list = selectedDateKey ? recordsOn(selectedDateKey) : [];

  if (list.length > 0) {
    noStroke();
    fill(MUTED);
    textAlign(CENTER, CENTER);
    textStyle(NORMAL);
    textSize(11);
    text("LOGGED THIS DAY", L.listX + L.listW / 2, L.listY);

    for (let i = 0; i < list.length; i++) {
      let y = L.listY + 28 + i * 28;

      fill(INK);
      textAlign(LEFT, CENTER);
      textStyle(BOLD);
      textSize(14);
      text(durationLabel(list[i].minutes), L.listX + 8, y);

      fill(MUTED);
      textAlign(RIGHT, CENTER);
      textStyle(NORMAL);
      textSize(10);
      text("DELETE", L.listX + L.listW - 8, y);
    }
  }

  // 안내 문구 (연결 오류는 빨간색)
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(12);

  if (callsError) {
    fill("#E5322D");
    textStyle(NORMAL);
    text("SYNC ERROR - CHECK THE LINK OR INTERNET", width / 2, height - 24);
  } else if (millis() < syncMessageUntil) {
    fill(INK);
    textStyle(BOLD);
    text(syncMessage, width / 2, height - 24);
  }

  // LINK 버튼 (왼쪽 위). 연결되면 노란색 LINKED로 변경됨.
  let sb = getSyncButton();

  drawPillButton(
    sb.x,
    sb.y,
    sb.w,
    sb.h,
    dbUrl === "" ? "LINK" : "LINKED",
    540,
    dbUrl === "" ? BG_NORMAL : BG_BOTH_ON,
    true,
    11,
  );

  // 돌아가기 버튼 (홈 버튼 자리)
  let b = getHomeButton();
  drawPillButton(b.x, b.y, b.w, b.h, "BACK", 530, BG_NORMAL);
}

function handleCalendarClick() {
  let L = getCalLayout();
  let todayKey = getTodayKey();
  let firstDay = new Date(calYear, calMonth, 1).getDay();
  let daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  // BACK
  let hb = getHomeButton();

  if (mouseInRect(hb.x, hb.y, hb.w, hb.h)) {
    screenMode = "main";
    return;
  }

  // LINK 버튼
  let sb = getSyncButton();

  if (mouseInRect(sb.x, sb.y, sb.w, sb.h)) {
    connectShare();
    return;
  }

  // 이전 달 / 다음 달
  if (dist(mouseX, mouseY, L.calX + 24, L.monthY) < 24) {
    calMonth--;

    if (calMonth < 0) {
      calMonth = 11;
      calYear--;
    }

    return;
  }

  if (dist(mouseX, mouseY, L.calX + L.calW - 24, L.monthY) < 24) {
    calMonth++;

    if (calMonth > 11) {
      calMonth = 0;
      calYear++;
    }

    return;
  }

  // 날짜 선택 (미래 날짜는 선택 불가)
  for (let day = 1; day <= daysInMonth; day++) {
    let key = makeDateKey(calYear, calMonth, day);
    let c = getDayCenter(L, firstDay, day);

    if (
      key <= todayKey &&
      dist(mouseX, mouseY, c.x, c.y) < min(L.cell, L.rowH) * 0.5
    ) {
      selectedDateKey = key;
      return;
    }
  }

  // 통화 시간 선택
  for (let i = 0; i < durationOptions.length; i++) {
    let r = L.opts[i];

    if (mouseInRect(r.x, r.y, r.w, r.h)) {
      selectedDuration = durationOptions[i].minutes;
      return;
    }
  }

  // SAVE
  if (
    mouseInRect(L.save.x, L.save.y, L.save.w, L.save.h) &&
    selectedDateKey !== "" &&
    selectedDuration !== null
  ) {
    addCallRecord(selectedDateKey, selectedDuration);

    selectedDuration = null;
    savedUntil = millis() + 1500;
    return;
  }

  // DELETE
  let list = selectedDateKey ? recordsOn(selectedDateKey) : [];

  for (let i = 0; i < list.length; i++) {
    let y = L.listY + 28 + i * 28;

    if (
      mouseX > L.listX + L.listW - 80 &&
      mouseX < L.listX + L.listW &&
      abs(mouseY - y) < 18
    ) {
      deleteCallRecord(list[i].id);
      return;
    }
  }
}

// ------------------------------------------
// 모바일 레이아웃 (위아래 페이지 스크롤)
// ------------------------------------------

// 세로로 긴 화면이거나 폭이 좁으면 모바일 배치
function isMobile() {
  return width < height || width < 760;
}

// [위쪽 페이지, 아래쪽 페이지]: 상대방이 먼저, 내가 아래
function getMobileOrder() {
  return userRole === 1 ? [0, 1] : [1, 0];
}

// 이 쪽 페이지의 맨 위가 화면 어디(y)에 그려지는지 (데스크탑은 항상 0)
function getPageTop(side) {
  if (!isMobile()) return 0;

  return getMobileOrder().indexOf(side) * height - scrollPos;
}

// 이 쪽 캐릭터의 가운데 x
function getSideX(side) {
  if (isMobile()) return width / 2;

  return side === 0 ? width * 0.25 : width * 0.75;
}

function goToPage(index) {
  if (index !== pageIndex) menuOpen = [false, false];

  pageIndex = index;
}

// 손을 떼면 페이지가 부드럽게 제자리
function updateMobileScroll() {
  if (!isMobile() || touchDragging) return;

  let target = pageIndex * height;

  scrollPos = lerp(scrollPos, target, 0.2);

  if (abs(scrollPos - target) < 0.5) scrollPos = target;
}

// ---------- 스와이프 ----------

function setupMobileScroll() {
  let canvasEl = drawingContext.canvas;

  // 화면을 밀어도 브라우저가 스크롤/새로고침하지 않게
  canvasEl.style.touchAction = "none";
  document.documentElement.style.overscrollBehavior = "none";
  document.body.style.overscrollBehavior = "none";
  document.body.style.overflow = "hidden";

  canvasEl.addEventListener("touchstart", onSwipeStart, { passive: true });
  canvasEl.addEventListener("touchmove", onSwipeMove, { passive: true });
  canvasEl.addEventListener("touchend", onSwipeEnd, { passive: true });
  canvasEl.addEventListener("touchcancel", onSwipeEnd, { passive: true });
}

function onSwipeStart(e) {
  if (!isMobile() || screenMode !== "main" || cameraOpen) return;

  touchDragging = true;
  touchStartY = e.touches[0].clientY;
  touchStartScroll = scrollPos;
  touchStartPage = pageIndex;
  touchMoved = 0;
}

function onSwipeMove(e) {
  if (!touchDragging) return;

  let dy = touchStartY - e.touches[0].clientY;

  touchMoved = max(touchMoved, abs(dy));
  scrollPos = constrain(touchStartScroll + dy, 0, height);
}

function onSwipeEnd() {
  if (!touchDragging) return;

  touchDragging = false;

  let moved = scrollPos - touchStartScroll;

  // 50px 이상 밀면 다음 페이지로, 아니면 원래 페이지로
  if (abs(moved) > 50) {
    goToPage(moved > 0 ? 1 : 0);
  } else {
    goToPage(touchStartPage);
  }

  // 스와이프 뒤에 따라오는 탭(클릭)은 무시
  if (touchMoved > 10) {
    ignoreTapUntil = millis() + 400;
  }
}

function mouseWheel(event) {
  if (!isMobile() || screenMode !== "main" || cameraOpen) return;

  if (millis() > wheelLockUntil && abs(event.deltaY) > 4) {
    goToPage(event.deltaY > 0 ? 1 : 0);
    wheelLockUntil = millis() + 500;
  }

  return false;
}

// ---------- 모바일 화면 그리기 ----------

function drawMobilePages() {
  let target = getKnockTargetSide();

  for (let side = 0; side < 2; side++) {
    let top = getPageTop(side);
    if (top <= -height || top >= height) continue;

    push();
    translate(0, top);

    noStroke();
    fill(getSideBg(side));
    rect(0, 0, width, height + 1);

    drawPerson(side, width / 2);

    // 상대방 페이지에만 KNOCK 버튼
    if (side === target) {
      applyTheme(0);
      drawMobileCameraButton();
    }

    pop();
  }

  applyTheme(0);
  drawPageDots();
}

// 오른쪽 가장자리의 페이지 표시 점
function drawPageDots() {
  let cx = width - 12;
  let cy = height / 2;
  let active = scrollPos > height / 2 ? 1 : 0;

  push();
  stroke(0, 0, 0, 80);
  strokeWeight(1);

  for (let i = 0; i < 2; i++) {
    fill(i === active ? color(255, 255, 255, 235) : color(128, 128, 128, 120));
    circle(cx, cy + (i - 0.5) * 18, 9);
  }

  pop();
}

// ---------- 모바일 KNOCK 버튼 (상대방 페이지의 왼쪽 위) ----------

function getMobileCameraButton() {
  return { x: 24, y: 24, w: 84, h: 34 };
}

function isOnMobileCameraButton() {
  let b = getMobileCameraButton();
  let ly = mouseY - getPageTop(getKnockTargetSide());

  return mouseX > b.x && mouseX < b.x + b.w && ly > b.y && ly < b.y + b.h;
}

function drawMobileCameraButton() {
  let b = getMobileCameraButton();

  drawPillButton(b.x, b.y, b.w, b.h, "KNOCK", 55, BG_NORMAL, true, 12);
}

// ---------- 카메라 창 크기와 위치 ----------

function getCamSize() {
  if (isMobile()) return min(width * 0.6, height * 0.36, 280);

  return min(width * 0.26, height * 0.3, 240);
}

function getCamCenterY() {
  return isMobile() ? height * 0.5 : height * 0.62;
}

// ---------- 말풍선 메뉴의 옵션 y 위치 ----------

// 데스크탑은 아래로, 모바일은 위로
function getOptionY(menuY, i) {
  if (isMobile()) return menuY - (messageOptions.length - i) * MENU_STEP;

  return menuY + (i + 1) * MENU_STEP;
}

// ------------------------------------------
// 말풍선 문구
// ------------------------------------------

// 옵션에 보이는 문구 (side: 0 = SEONGYOON이 고르는 메뉴, 1 = HEESEO가 고르는 메뉴)
function getOptionLabel(id, side) {
  if (id === "none") return "NONE";
  if (id === "play") return (side === 0 ? "희서야" : "성윤아") + " 나랑 놀자";
  if (id === "busy") return "미안! 지금 조금 바빠. 이따 전화할게";
  if (id === "urgent") return "[긴급] 나 피자 먹기 직전이야. 전화바람!";

  return "(직접입력)";
}

function chooseMessage(side, index) {
  let id = messageOptions[index];

  if (id === "none") {
    messages[side] = "";
    return;
  }

  let msg = getOptionLabel(id, side);

  if (id === "custom") {
    msg = askCustomMessage();

    // 취소하거나 비워두면 그대로 둬요
    if (msg === "") return;
  }

  messages[side] = msg;
  messageStart[side] = Date.now();

  // 입력한 한글 글자를 미리 불러오기
  document.fonts.load('700 16px "' + FONT_KO + '"', msg);
}

function askCustomMessage() {
  let input = window.prompt("Type your message (up to 40 characters)", "");

  if (input === null) return "";

  return input.trim().slice(0, 40);
}

// 남은 시간 문구 (예: 58 MIN LEFT)
function getRemainingText(side) {
  let left = MESSAGE_DURATION - (Date.now() - messageStart[side]);
  let mins = ceil(left / 60000);

  return mins <= 1 ? "< 1 MIN LEFT" : mins + " MIN LEFT";
}

// 옵션 칸의 폭
function getOptionW() {
  return isMobile() ? min(width - 40, 340) : min(width / 2 - 24, 340);
}

// 한글이 들어 있으면 Sunflower, 아니면 Klee One
function fontFor(str) {
  return /[\u3131-\u318E\uAC00-\uD7A3]/.test(str) ? FONT_KO : FONT_EN;
}

// 글자가 maxW 안에 들어오도록 글자 크기를 줄이기 (한글은 배율을 곱한 크기에서 시작)
// 글자가 maxW 안에 들어오도록 글자 크기를 줄여요 (한글은 배율을 곱한 크기, 일반체)
function fitTextSize(str, maxW, size) {
  let isKorean = fontFor(str) === FONT_KO;

  textFont(fontFor(str));
  textStyle(isKorean ? NORMAL : BOLD);

  if (isKorean) size *= KO_SCALE;

  textSize(size);

  while (size > 10 && textWidth(str) > maxW) {
    size -= 1;
    textSize(size);
  }

  return size;
}

// maxW 안에 들어오도록 줄바꿈 (현재 글자 크기 기준)
function wrapText(str, maxW) {
  let lines = [];
  let line = "";

  for (let word of str.split(" ")) {
    let test = line === "" ? word : line + " " + word;

    if (textWidth(test) <= maxW) {
      line = test;
      continue;
    }

    if (line !== "") lines.push(line);
    line = "";

    // 한 단어가 너무 길면 글자 단위로 잘라요
    for (let ch of word) {
      if (textWidth(line + ch) > maxW && line !== "") {
        lines.push(line);
        line = ch;
      } else {
        line += ch;
      }
    }
  }

  if (line !== "") lines.push(line);

  return lines;
}

// ------------------------------------------
// 폰트 불러오기
// ------------------------------------------

async function loadFonts() {
  // 미리 불러둘 한글 (말풍선 문구에 쓰는 글자들)
  let sample =
    "희서야성윤아나랑놀자미안지금조금바빠이따전화할게긴급피자먹기직전이야전화바람직접입력";

  let load = Promise.all([
    document.fonts.load('400 16px "' + FONT_EN + '"', "ABC abc 123"),
    document.fonts.load('700 16px "' + FONT_EN + '"', "ABC abc 123"),
    document.fonts.load('500 16px "' + FONT_KO + '"', sample),
    document.fonts.load('700 16px "' + FONT_KO + '"', sample),
  ]);

  // 3초가 지나도 안 되면 기본 글꼴로 시작해요
  let timeout = new Promise((resolve) => setTimeout(resolve, 3000));

  try {
    await Promise.race([load, timeout]);
  } catch (e) {
    console.warn("Font loading failed:", e);
  }
}

// ------------------------------------------
// 통화를 오래 안 하면 낯빛이 파래짐
// ------------------------------------------

// 0 = 정상, 1 = 가장 파랗게
function getPaleAmount() {
  if (!callsLoaded) return 0;

  let d = daysSinceLastCall();

  // 기록이 아직 없거나 일주일이 안 지났으면 정상
  if (d === null || d < CALL_ALERT_DAYS) return 0;

  return constrain(map(d, CALL_ALERT_DAYS, PALE_FULL_DAYS, 0.15, 1), 0.15, 1);
}

// 캐릭터에 입힐 색 (정상이면 흰색 = 변화 없음)
function getPaleTint() {
  return lerpColor(
    color(255),
    color(PALE_COLOR[0], PALE_COLOR[1], PALE_COLOR[2]),
    getPaleAmount(),
  );
}

// ------------------------------------------
// 스위치 / 발자국 실시간 연동 (Firebase)
// ------------------------------------------

const STATE_PULL_INTERVAL = 2000; // 상대 상태를 가져오는 간격 (밀리초)
const STATE_PUSH_INTERVAL = 300; // 내 상태가 바뀌었는지 확인하는 간격

let stateReady = false; // 서버의 처음 상태를 한 번 가져왔는지
let syncedUrl = null;
let syncedRole = null;
let lastStatusSig = "";
let lastFootSig = "";
let lastMsgSig = "";

function getSideStatus(side) {
  if (side === 0) return { on: myStatus, start: myStatusStart };
  return { on: friendStatus, start: friendStatusStart };
}

function setSideStatus(side, on, start) {
  if (side === 0) {
    myStatus = on;
    myStatusStart = start;
  } else {
    friendStatus = on;
    friendStatusStart = start;
  }
}

function checkSyncReset() {
  if (syncedUrl !== dbUrl || syncedRole !== userRole) {
    syncedUrl = dbUrl;
    syncedRole = userRole;
    stateReady = false;
    lastStatusSig = "";
    lastFootSig = "";
    lastMsgSig = "";
  }
}

function footKey(list) {
  return list
    .map((f) => [f.dir, f.dx, f.dy, f.angle, f.size].join(","))
    .join("|");
}

function syncActive() {
  return dbUrl !== "" && userRole !== null && screenMode !== "select";
}

async function sendState(key, value) {
  try {
    let res = await fetch(dbUrl + "/state/" + key + ".json", {
      method: "PUT",
      body: JSON.stringify(value),
    });

    if (!res.ok) throw new Error("HTTP " + res.status);

    return true;
  } catch (e) {
    console.error("State save error:", e);
    return false;
  }
}

function pushIfChanged() {
  checkSyncReset();

  if (!syncActive() || !stateReady) return;

  let me = userRole;
  let st = getSideStatus(me);
  let statusSig = st.on + "/" + st.start;

  if (statusSig !== lastStatusSig) {
    lastStatusSig = statusSig;

    sendState("s" + me, { on: st.on, start: st.start }).then((ok) => {
      if (!ok) lastStatusSig = "";
    });
  }

  // 내 말풍선
  let msgSig = messages[me] + "/" + messageStart[me];

  if (msgSig !== lastMsgSig) {
    lastMsgSig = msgSig;

    sendState("m" + me, { text: messages[me], start: messageStart[me] }).then(
      (ok) => {
        if (!ok) lastMsgSig = "";
      },
    );
  }

  let writeSide = getKnockTargetSide();
  let footSig = footKey(footprints[writeSide]);

  if (footSig !== lastFootSig) {
    lastFootSig = footSig;

    sendState("f" + writeSide, footprints[writeSide]).then((ok) => {
      if (!ok) lastFootSig = "";
    });
  }
}

async function pullState() {
  checkSyncReset();

  if (!syncActive() || document.hidden) return;

  try {
    let res = await fetch(dbUrl + "/state.json");

    if (!res.ok) throw new Error("HTTP " + res.status);

    let data = (await res.json()) || {};
    let me = userRole;
    let writeSide = getKnockTargetSide();

    for (let side = 0; side < 2; side++) {
      if (side === me && stateReady) continue;

      let s = data["s" + side];
      let on = false;
      let start = 0;

      if (s && s.on && typeof s.start === "number") {
        if (Date.now() - s.start < SIGNAL_DURATION) {
          on = true;
          start = s.start;
        }
      }

      setSideStatus(side, on, start);

      if (side === me) {
        lastStatusSig = on + "/" + start;
      }
    }

    for (let side = 0; side < 2; side++) {
      if (side === writeSide && stateReady) continue;

      let raw = data["f" + side];
      let list = raw
        ? Object.values(raw).filter(
            (f) => f && typeof f.dx === "number" && typeof f.dy === "number",
          )
        : [];

      if (footKey(list) !== footKey(footprints[side])) {
        footprints[side] = list;
      }

      if (side === writeSide) {
        lastFootSig = footKey(footprints[writeSide]);
      }
    }

    for (let side = 0; side < 2; side++) {
      // 내 쪽 말풍선은 처음 한 번만 서버 값을 가져오고, 그 뒤로는 내 화면이 기준
      if (side === me && stateReady) continue;

      let m = data["m" + side];
      let text = "";
      let start = 0;

      if (
        m &&
        typeof m.text === "string" &&
        m.text !== "" &&
        typeof m.start === "number" &&
        Date.now() - m.start < MESSAGE_DURATION
      ) {
        text = m.text;
        start = m.start;
      }

      // 새로 받은 한글 글자를 미리 불러오기
      if (text !== "" && messages[side] !== text) {
        document.fonts.load('700 16px "' + FONT_KO + '"', text);
      }

      messages[side] = text;
      messageStart[side] = start;

      if (side === me) {
        lastMsgSig = text + "/" + start;
      }
    }

    stateReady = true;
  } catch (e) {
    console.error("State load error:", e);
  }
}
