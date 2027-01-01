// 사진 파일 이름 ↔ photos/ 원본 번호 표.
// resize-photos.mjs(사진 줄이기)와 photo-dates.mjs(촬영일 읽기)가 같이 쓴다.
import path from "node:path";

export const SRC_DIR = "photos";

/** 원본 번호 → photos/ 의 원본 파일 경로. PNG 원본은 표에 ext: "png" 를 적는다. */
export const source = (n, ext = "jpg") => path.join(SRC_DIR, `김차돌 (${n}).${ext}`);

/** 표의 한 줄(숫자 또는 { n, ... })에서 원본 번호만 꺼낸다. */
export const sourceNumber = (entry) => (typeof entry === "number" ? entry : entry.n);

/** 표의 한 줄(숫자 또는 { n, ext, ... })이 가리키는 원본 파일 경로 */
export const sourceOf = (entry) => (typeof entry === "number" ? source(entry) : source(entry.n, entry.ext));

// 파일 이름 → photos/ 의 원본 번호. lib/gallery.ts 가 이 파일 이름을 쓴다.
// 새 사진은 맨 뒤에 이어 붙이고, 이미 있는 이름의 번호는 바꾸지 않는다.
export const PHOTOS = {
  // 표지
  main: 101,
  // 산책길
  "gallery-01": 13,
  "gallery-02": 15,
  "gallery-03": 8,
  "gallery-04": 20,
  "gallery-05": { n: 4, crop: { left: 0.12, top: 0.135, size: 0.8 } }, // 낙엽 길은 남기고 배경을 조금 줄인다
  "gallery-11": 31,
  "gallery-12": { n: 25, crop: { left: 0.2, top: 0.13, size: 0.75 } }, // 잔디밭 오른쪽에 있던 차돌이를 가운데로
  "gallery-13": { n: 36, crop: { left: 0.2, top: 0.19, size: 0.7 } },
  "gallery-14": 40,
  "gallery-15": { n: 56, crop: { left: 0.22, top: 0.12, size: 0.75 } }, // 보도블록 오른쪽에 있던 차돌이를 가운데로
  // 비 오는 날
  // 차돌이가 작게 찍혀서 차돌이 중심으로 잘라 쓴다. (crop: 원본 대비 비율)
  "gallery-45": { n: 19, crop: { left: 0.27, top: 0.24, size: 0.62 } },
  "gallery-46": { n: 24, crop: { left: 0.25, top: 0.23, size: 0.62 } },
  "gallery-47": { n: 6, crop: { left: 0.25, top: 0.27, size: 0.62 } },
  // 소풍
  "gallery-17": 54,
  "gallery-18": 53,
  "gallery-31": 45,
  "gallery-20": { n: 48, crop: { left: 0.125, top: 0.16, size: 0.7 } }, // 뒤의 사람 다리를 줄인다
  "gallery-21": { n: 47, crop: { left: 0.18, top: 0.085, size: 0.75 } },
  // 카페
  "gallery-08": { n: 23, crop: { left: 0.23, top: 0.28, size: 0.6 } }, // 솜뭉치에서 신사로 12살. 화분·의자를 줄이고 차돌이 위주로
  "gallery-09": 27,
  "gallery-10": 29,
  "gallery-22": { n: 37, crop: { left: 0.06, top: 0.17, size: 0.8 } }, // 차돌이와 간식 든 손이 크게 보이게 (꼬리까지)
  "gallery-23": 39,
  "gallery-30": { n: 50, crop: { left: 0.01, top: 0.04, size: 0.75 } }, // 꼬리부터 발끝까지 차돌이가 가운데 오게
  // 숲길
  "gallery-42": 122,
  "gallery-43": { n: 121, position: "left" },
  "gallery-44": { n: 120, position: "left" },
  // 햇살 좋은 날
  "gallery-38": 115,
  "gallery-39": { n: 116, crop: { left: 0.13, top: 0, width: 0.5625, height: 1 } }, // 가로 원본에서 왼쪽 차돌이 쪽만 3:4로
  "gallery-40": 117,
  "gallery-41": 118,
  // 겨울
  "gallery-32": 74,
  "gallery-33": 75,
  "gallery-35": 90,
  "gallery-37": 2,
  // 친구들과 (보호자 동의를 받은 사진만)
  "gallery-34": 76,
  "gallery-25": { n: 41, crop: { left: 0.19, top: 0.08, size: 0.8 } }, // 탁자 다리·바지를 줄이고 세 강아지 위주로
  "gallery-26": { n: 49, crop: { left: 0.2175, top: 0.188, size: 0.605 } }, // 사람 다리를 줄이려고 최대한 자른다. 정사각형 칸에서 귀끝 털이 살짝 잘리는 것은 보호자 확인. 얼굴 쪽에 여백을 더 둔다
  "gallery-27": { n: 46, crop: { left: 0.225, top: 0.2, size: 0.65 } },
  // 처음엔 프로필용이었고 지금은 사진첩(카페)에 있다.
  "gallery-28": 58,
  // 가을
  "gallery-48": { n: 3, crop: { left: 0.08, top: 0.2, size: 0.8 } },
  "gallery-49": { n: 9, crop: { left: 0.155, top: 0.2, size: 0.75 } }, // 위쪽 아파트는 잘라낸다
  "gallery-54": { n: 32, crop: { left: 0.29, top: 0.26, size: 0.42 } },
  // 프로필과 "차돌이는요" 소개 네 칸
  "gallery-50": { n: 16, crop: { left: 0.1, top: 0.17, size: 0.75 } }, // ABOUT 첫머리. 공원 배경을 조금 줄이고 차돌이 위주로
  "gallery-51": { n: 21, crop: { left: 0.14, top: 0.16, size: 0.75 } }, // 소개 "씩씩한 모험가". 차돌이가 작아 보이지 않게 조금 당긴다
  "gallery-52": 26,
  "gallery-53": { n: 30, crop: { left: 0.25, top: 0.26, size: 0.5 } },
  "gallery-56": { n: 55, crop: { left: 0.08, top: 0.17, size: 0.785 } }, // 위쪽 커튼을 줄이고 엎드린 차돌이 위주로, 오른쪽 끝 검은 띠는 잘라낸다
  // 2026-11 새로 고른 사진
  "gallery-57": 43, // 카페 (원본이 지워진 gallery-24 대신)
  // 친구들과 (보호자 동의를 받은 사진만)
  "gallery-58": 62,
  "gallery-59": 69,
  "gallery-60": 72,
  "gallery-61": 89,
  // 봄
  "gallery-62": 82,
  "gallery-63": 85,
  "gallery-64": 105,
  "gallery-65": 112,
  "gallery-66": 81,
  // 여름
  "gallery-67": { n: 64, crop: { left: 0, top: 0.1, size: 0.8 } }, // 파도 앞 차돌이 위주로 살짝. 위쪽 피서객을 줄인다
  "gallery-68": 79,
  // 가까이서
  "gallery-69": 131,
  "gallery-70": 93,
  "gallery-71": { n: 109, crop: { left: 0.1, top: 0.025, size: 0.893 } }, // 얼굴을 가운데로
  "gallery-72": 107,
  "gallery-73": 129,
  // 카페
  "gallery-74": { n: 60, crop: { left: 0.2, top: 0.22, size: 0.6 } }, // 솜뭉치에서 신사로 11살. 창문과 테이블을 줄이고 차돌이 위주로
  "gallery-75": { n: 70, crop: { left: 0.15, top: 0.1, size: 0.75 } }, // 차돌이 얼굴이 위쪽을 채우게
  // 소풍
  "gallery-76": 66,
  "gallery-77": 94,
  // 가을
  "gallery-78": 133,
  "gallery-79": 63,
  // 산책길
  "gallery-80": { n: 123, crop: { left: 0.03, top: 0.16, size: 0.84 } }, // 차돌이 위주로, 뒤로 이어지는 계단 길은 남긴다
  // 2026-11 아기 때 사진과 새 사진
  // 어릴 적 (137·138·141·142는 원본이 720×960으로 작아서 작은 자리에 둔다)
  // 배경이 바닥뿐인 사진은 차돌이가 가운데 오게 잘라 쓴다.
  "gallery-81": 142,
  "gallery-82": { n: 137, crop: { left: 0.02, top: 0, width: 0.96, height: 0.72 } }, // 9:16. 귀와 앞발이 다 보이게, 아래 담요만 조금 줄인다
  "gallery-83": { n: 140, crop: { left: 0.08, top: 0, size: 0.7 } }, // 바닥보다 차돌이 위주로
  "gallery-84": { n: 141, crop: { left: 0.2, top: 0.15, size: 0.7 } },
  "gallery-85": { n: 138, crop: { left: 0.2, top: 0, size: 0.7 } },
  "gallery-86": 143,
  "gallery-87": { n: 146, crop: { left: 0.4, top: 0.08, size: 0.6 } }, // 가방 위로 나온 얼굴 쪽
  // 가까이서
  "gallery-88": 144,
  "gallery-89": 151,
  "gallery-90": 152,
  // 카페
  "gallery-91": 145,
  // 여름
  "gallery-92": { n: 147, crop: { left: 0.2, top: 0.28, size: 0.7 } },
  "gallery-93": { n: 148, crop: { left: 0.12, top: 0.2, size: 0.65 } },
  // 산책길
  "gallery-94": { n: 149, crop: { left: 0.132, top: 0.214, size: 0.7225 } }, // 흙길·나무 둥치를 줄이고 차돌이 위주로. 귀 끝·앞발은 남긴다
  // 겨울
  "gallery-95": 153,
  "gallery-96": 154,
  // 산책길 (처음엔 푸터 후보였던 데크 길 사진)
  "gallery-97": 125,
  // 2026-11 새 사진
  "gallery-98": 136, // 어릴 적 (원본 720×960)
  "gallery-99": 155, // 여름
  "gallery-100": 156,
  "gallery-101": { n: 157, crop: { left: 0.1, top: 0.2, size: 0.6 } }, // 갸우뚱 (소개 "다 알아듣고 있어요"). 차돌이 중심으로
  "gallery-102": { n: 158, position: "top" }, // 9:16. 아래쪽 인스타 아이디 글씨가 안 보이게 위쪽을 남긴다
  "gallery-103": 159, // 카페
  "gallery-104": 160, // 뼈 간식 (소개 "간식 사냥꾼이에요")
  "gallery-105": 161,
  "gallery-106": 162, // 여름
  "gallery-107": { n: 163, crop: { left: 0.17, top: 0, width: 0.42, height: 1 } }, // 가로 사진에서 차돌이 쪽만
  "gallery-108": { n: 164, crop: { left: 0.22, top: 0, width: 0.42, height: 1 } },
  "gallery-109": { n: 165, crop: { left: 0.16, top: 0.47, size: 0.53 } }, // 뒤쪽 피서객이 안 나오게 아래쪽만
  "gallery-110": 166,
  "gallery-111": { n: 150, crop: { left: 0, top: 0, width: 0.58, height: 1 } }, // 가로 사진에서 자는 얼굴 쪽
  // 2026-11 날짜를 보호자에게 받은 사진 (원본에 촬영일 없음)
  "gallery-112": 139, // 어릴 적 (원본 720×960)
  "gallery-113": { n: 130, crop: { left: 0.2, top: 0, width: 0.75, height: 1 } }, // 산책길. 정사각형 원본에서 오른쪽 귀까지 보이게
  "gallery-114": 134, // 산책길
  "gallery-115": 128, // 가까이서
  "gallery-116": 132, // 가까이서 (gallery-69와 같은 날)
  "gallery-117": { n: 34, crop: { left: 0.17, top: 0.15, size: 0.75 } }, // 소풍. 보라 돗자리, 꼬리까지 보이게
  "gallery-118": { n: 92, crop: { left: 0.2, top: 0, width: 0.5625, height: 1 } }, // 더 가까이. 포대기에서 조는 얼굴(푸터 사진과 같은 원본)
  "gallery-119": { n: 91, crop: { left: 0.12, top: 0.12, size: 0.8 } }, // 더 가까이. 포대기에서 조는 얼굴
  // 2026-11 어릴 적부터의 새 사진 (날짜가 없는 원본은 보호자에게 받은 달을 손으로 채웠다)
  "gallery-120": 169, // 더 가까이 · 첫 화면 "차돌이는요"
  // 아기 차돌
  "gallery-121": { n: 191, crop: { left: 0.05, top: 0, size: 0.9 } }, // 집에 온 다음 주, 상자 속. 귀가 맨 위에 닿아 있어 정사각형 칸에서는 위쪽 기준(focus: "top")으로 보인다
  "gallery-122": 190,
  "gallery-123": { n: 176, crop: { left: 0.12, top: 0.13, size: 0.76 } }, // 원본 750×1000. 담요·마루를 줄이고 차돌이 위주로
  "gallery-124": 186, // 정사각형 원본
  // 봄
  "gallery-125": { n: 187, crop: { left: 0.1, top: 0.1, size: 0.9 } }, // 가장자리만 살짝 줄여 차돌이를 가운데로 (솜뭉치에서 신사로 2015 · 1살)
  "gallery-126": 188,
  "gallery-127": { n: 2, ext: "png", crop: { left: 0.18, top: 0.04, width: 0.66, height: 0.665 } }, // 아래쪽 무릎이 덜 나오게 얼굴 쪽만
  // 여름
  "gallery-128": { n: 173, crop: { left: 0.22, top: 0.28, size: 0.45 } }, // 넓은 모래사장에서 차돌이 쪽으로
  // 겨울
  "gallery-129": 172,
  "gallery-130": 177,
  "gallery-131": 178,
  "gallery-132": { n: 167, crop: { left: 0.133, top: 0.147, size: 0.733 } }, // 차돌이를 가로·세로 가운데로(정사각형 칸에서도 귀·발이 다 보이게)
  "gallery-133": { n: 168, crop: { left: 0.41, top: 0, width: 0.5625, height: 1 } }, // 가로 사진에서 차돌이 쪽만
  // 산책길
  "gallery-134": { n: 174, crop: { left: 0.15, top: 0.3, size: 0.65 } }, // 아파트를 줄이고 달려오는 차돌이 위주로
  "gallery-135": { n: 175, crop: { left: 0.2, top: 0.25, size: 0.7 } },
  "gallery-136": { n: 189, crop: { left: 0.05, top: 0.28, size: 0.7 } },
  "gallery-137": { n: 180, crop: { left: 0.18, top: 0.09, size: 0.7 } }, // 차돌이를 가운데로, 아래 흙바닥을 줄인다
  "gallery-138": { n: 181, crop: { left: 0, top: 0, size: 0.93 } }, // 꼬리부터 얼굴까지 남기고 차돌이를 가운데로
  "gallery-139": { n: 182, crop: { left: 0.24, top: 0, width: 0.5625, height: 1 } }, // 가로 사진에서 얼굴 쪽
  // 호숫가
  "gallery-140": 183,
  "gallery-141": 184,
  "gallery-142": 185,
  "gallery-143": { n: 179, crop: { left: 0.33, top: 0, width: 0.5625, height: 1 } }, // 가로 사진에서 차돌이 쪽만
  // 더 가까이
  "gallery-144": 170,
  "gallery-145": 171,
  "gallery-146": { n: 192, crop: { left: 0.42, top: 0, width: 0.5625, height: 1 } }, // 가로 사진에서 자는 얼굴 쪽
  "gallery-147": { n: 159, crop: { left: 0.17, top: 0.3, size: 0.7 } }, // 소개 "카페 단골 손님" 카드. gallery-103(사진첩)과 같은 원본을 차돌이 위주로
  // 가을 (2026-11 낙엽길 산책)
  "gallery-148": { n: 193, crop: { left: 0.26, top: 0.15, size: 0.64 } }, // 올려다보는 얼굴 위주로, 왼쪽 흙길을 줄여서. 홈 소개 "동네 신사" 카드
  "gallery-149": { n: 194, crop: { left: 0.19, top: 0.17, size: 0.8 } }, // 위쪽 상자를 빼고 차돌이 위주로
  "gallery-150": { n: 195, crop: { left: 0.285, top: 0.265, size: 0.45 } }, // 차·도로·기둥을 빼고 낙엽 위 차돌이만
  // 겨울 (2021-02 무릎 위 겨울 산책). 솜뭉치에서 신사로 6살
  "gallery-151": { n: 126, crop: { left: 0.11, top: 0.2, size: 0.75 } }, // 보호자는 거의 빼고 차돌이 위주로(왼쪽 털 바로 앞까지)
  // 5살 (2019-04 ~ 2020-03)
  "gallery-152": 196, // 더 가까이: 주황 배경 촬영
  "gallery-153": 197,
  "gallery-154": 198,
  "gallery-155": 199, // 소풍: 텐트
  "gallery-156": 200, // 더 가까이: 하늘색 배경 촬영
  "gallery-157": 201, // 소풍: 돗자리
  "gallery-158": { n: 202, crop: { left: 0.31, top: 0.18, size: 0.55 } }, // 가을: 넓은 잔디밭에서 차돌이 쪽만. 솜뭉치에서 신사로 5살
  "gallery-159": { n: 203, crop: { left: 0.25, top: 0.18, size: 0.55 } }, // 오른쪽 돗자리를 빼고 차돌이 쪽만
  // 6살 (2020)
  "gallery-160": 204, // 봄: '차돌' 이름표와 흰 털옷
  "gallery-161": 205,
  "gallery-162": 206,
  "gallery-163": { n: 207, crop: { left: 0.12, top: 0.12, size: 0.88 } }, // 여름: 귀 끝부터 발끝까지 남기고 왼쪽 아래 보호자 다리를 줄인다
  "gallery-164": { n: 208, crop: { left: 0.1, top: 0.12, size: 0.85 } },
  "gallery-165": { n: 209, crop: { left: 0.05, top: 0.13, size: 0.77 } }, // 뒤쪽 사람을 빼고 차돌이 위주로
  // 카페 (2025-07)
  "gallery-166": { n: 65, crop: { left: 0.09, top: 0.14, size: 0.75 } }, // 매트 위 차돌이 위주로, 위쪽 나무 벽과 바닥 러그를 줄인다
  // 8살 (2022-04 ~ 2023-02)
  "gallery-167": { n: 103, crop: { left: 0.11, top: 0.17, size: 0.75 } }, // 겨울: 위쪽 사람과 빈 잔디를 줄인다
  "gallery-168": { n: 110, crop: { left: 0.04, top: 0.13, size: 0.82 } }, // 봄: 뒤쪽 사람 다리를 줄인다
  "gallery-169": { n: 102, crop: { left: 0.12, top: 0.13, size: 0.82 } }, // 카페: 창밖 거리를 줄인다
  "gallery-170": { n: 113, crop: { left: 0.12, top: 0.2, size: 0.75 } }, // 봄: 뒤쪽 나무 줄이 보이게 조금 넓게. 솜뭉치에서 신사로 8살
  // 솜뭉치 시절 (2014-08 ~ 09)
  "gallery-171": { n: 210, crop: { left: 0.13, top: 0.16, size: 0.74 } }, // 문틈으로 간식을 물고 나오는 모습 (211은 2초 뒤 같은 장면이라 뺐다)
  "gallery-172": { n: 212, turn: 270, crop: { left: 0.149, top: 0.206, width: 0.84, height: 0.63 } }, // 휴대폰을 옆으로 들고 찍은 가로 원본. 신문 글씨가 바로 서게 돌리면 세로가 된다. 원본은 221번에서 212번으로 옮겨졌다
  "gallery-173": { n: 215, crop: { left: 0, top: 0.1, width: 0.9, height: 0.675 } }, // 215~220은 날짜 없는 작은 원본(810×1440). 2014-09로 손으로 채움
  "gallery-174": { n: 216, crop: { left: 0.255, top: 0.29, width: 0.7, height: 0.525 } }, // 담요를 줄이고 차돌이를 가운데로
  "gallery-175": { n: 217, crop: { left: 0.02, top: 0.125, width: 0.867, height: 0.65 } },
  "gallery-176": { n: 218, crop: { left: 0.1, top: 0.11, width: 0.8, height: 0.6 } }, // 꼬리 끝부터 발까지
  "gallery-177": { n: 219, crop: { left: 0.2, top: 0.23, width: 0.8, height: 0.6 } }, // 왼쪽 문짝을 줄인다
  "gallery-178": { n: 220, crop: { left: 0, top: 0, width: 1, height: 0.5625 } }, // 머리가 맨 위에 닿아 있어 위쪽부터 자른다
  // 더 가까이: 3살(2017-06) · 4살(2018-06)
  "gallery-179": 213,
  "gallery-180": { n: 214, crop: { left: 0.2, top: 0.04, size: 0.8 } }, // 왼쪽 보호자 발을 빼고 차돌이 위주로
  // 2026-11 ~ 12
  "gallery-181": { n: 221, crop: { left: 0.2, top: 0.22, size: 0.6 } }, // 겨울: 넓은 솔잎 땅을 줄이고 차돌이 위주로
  "gallery-182": { n: 222, crop: { left: 0.2, top: 0.2, size: 0.6 } }, // 비 오는 날: 문·바닥을 줄이고 차돌이 위주로
  "gallery-183": { n: 223, crop: { left: 0.05, top: 0.15, size: 0.85 } }, // 겨울: 트리는 남기고 바닥을 조금 줄인다
  "gallery-184": { n: 224, crop: { left: 0.1, top: 0.02, size: 0.82 } }, // 카페: 손에 올린 앞발과 꼬리 끝까지 보이게, 아래 탁자만 조금 줄인다
  "gallery-185": { n: 225, crop: { left: 0.3897, top: 0.3883, size: 0.3336 } }, // 친구들: 차돌이와 소진이 위주로, 휴대폰 든 손과 유리에 비친 사람은 뺀다
  "gallery-186": { n: 226, crop: { left: 0.17, top: 0.22, size: 0.6 } }, // 친구들: 소담이와 둘이 바위 위에 있게
  "gallery-187": { n: 227, crop: { left: 0.25, top: 0.25, size: 0.55 } }, // 산책길: 작게 찍힌 차돌이를 가까이
  "gallery-188": { n: 228, crop: { left: 0.225, top: 0.175, size: 0.72 } }, // 카페: 사진첩 정사각형 칸에서도 발·꼬리 끝은 남고 오른쪽 아래 파란 의자는 안 보이게
  "gallery-189": 229, // 더 가까이
  // 2026-12-28 새로운 카페에서 호두·소담이와
  "gallery-190": 230, // 친구들: 소개의 호두 사진
  "gallery-191": { n: 232, crop: { left: 0.08, top: 0.16, width: 0.82, height: 0.6833 }, out: { width: 1800, height: 1125 } }, // 친구들: 셋이 나란히. 빈 벽과 탁자만 줄이고 셋은 자르지 않는다
  "gallery-192": 231, // 친구들: 탁자 밑으로 보이는 셋
  "gallery-193": { n: 233, crop: { left: 0, top: 0.05, width: 0.94, height: 0.8139 }, out: { width: 1800, height: 1169 } }, // 친구들: 셋이 나란히, 혀를 날름하는 차돌이
  "gallery-194": { n: 234, crop: { left: 0.03, top: 0.1, size: 0.85 } }, // 친구들: 호두 옆에서 딴 데를 보는 차돌이
  "gallery-195": { n: 235, crop: { left: 0.09, top: 0.1, size: 0.88 } }, // 산책(가을): 곰돌이 귀 털옷. 위쪽 초록 그물만 빼고 귀와 발은 넉넉히
};
