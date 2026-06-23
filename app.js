// 교육심리 PBL 평가 데이터 (21명)
const studentData = [
  {
    name: "김서하",
    dept: "영어교육과",
    score: 20,
    rank: 1,
    grade: "S",
    letterGrade: "A+",
    strengths: [
      "생태학적 관점까지 포함하여 느린학습자를 환경과 상호작용 속에서 해석함",
      "프로젝트 목표와 관련 이론이 매우 유기적으로 잘 연결됨",
      "보고서 구조가 학술 논문 수준으로 대단히 체계적임"
    ],
    weaknesses: [
      "실제 학교 현장 적용 시 예상되는 현실적인 운영상 어려움에 대한 고려가 조금 더 보완되면 완벽함"
    ],
    opinion: "교육심리학 이론과 실제 지원 전략이 가장 균형 있게 연결된 최우수 보고서 중 하나입니다."
  },
  {
    name: "임아현",
    dept: "영어교육과",
    score: 20,
    rank: 1,
    grade: "S",
    letterGrade: "A+",
    strengths: [
      "느린학습자(민서)의 분석 과정이 논리적으로 흐름이 매우 좋음",
      "개인-환경 상호작용 관점을 뚜렷하게 제시함",
      "AI 활용 기록까지 성실히 보고서에 담아 신뢰성이 높음"
    ],
    weaknesses: [
      "지원 프로그램의 실증적 효과 검증 방안이 다소 간단하게 기술됨"
    ],
    opinion: "현직 교사의 실제적인 의사결정 과정을 생생하게 잘 반영해 낸 우수한 PBL 결과물입니다."
  },
  {
    name: "김서원",
    dept: "영어교육과",
    score: 20,
    rank: 1,
    grade: "S",
    letterGrade: "A+",
    strengths: [
      "자기효능감, 학습된 무기력, 기대-가치이론을 종합적·입체적으로 활용함",
      "학습자 행동을 단순 원인론이 아닌 다차원적(개인/환경/행동)으로 깊이 있게 분석함",
      "보고서의 학술적 구조와 논리 전개 능력이 대단히 뛰어남",
      "핵심 교육심리학 용어의 개념을 매우 정확하게 구사함"
    ],
    weaknesses: [
      "제안한 지원 프로그램의 정량적/정성적 효과 검증 방안 기술이 다소 약함"
    ],
    opinion: "학습자 특성 분석, 이론 적용, 그리고 지원 설계의 삼박자가 가장 잘 균형을 이룬 모범적인 과제입니다."
  },
  {
    name: "박서연",
    dept: "미술학과",
    score: 20,
    rank: 1,
    grade: "S",
    letterGrade: "A+",
    strengths: [
      "느린학습자 연구에 대한 문헌 고찰 수준이 학부생 수준을 크게 상회함",
      "연구 보고서 포맷을 정확히 갖추어 학문적 깊이가 돋보임",
      "본인의 전공(미술) 특성을 결합해 차별화된 정서 지원(SEL) 전략을 개발함",
      "다양한 학술 참고문헌을 매우 충실히 적재적소에 잘 제시함"
    ],
    weaknesses: [
      "전체 서술이 서사적으로 다소 길어, 핵심 분석 포인트가 명확하게 강조되지 못한 부분이 있음"
    ],
    opinion: "연구 논문에 가깝게 작성된 매우 깊이 있는 과제입니다. 미술 교과와 연계된 지원은 교수자에게도 매우 인상적이었습니다."
  },
  {
    name: "신하늘",
    dept: "영어교육과",
    score: 19,
    rank: 5,
    grade: "A",
    letterGrade: "A0",
    strengths: [
      "민서의 구체적인 행동 특성을 세밀하게 관찰·객관화하여 정리함",
      "PBL 프로젝트의 전반적인 구조가 직관적이고 군더더기 없이 명확함",
      "학급 환경의 맥락과 학생의 정서적 특성을 밀접하게 연결함"
    ],
    weaknesses: [
      "구체적인 지원 방안의 세부 실천 아이디어가 다소 일반적인 교실 전략 수준에 그침"
    ],
    opinion: "교육심리적 이론 기반 분석이 뛰어나며, 교사로서 학생을 돕고자 하는 실제적 시각이 우수하게 나타났습니다."
  },
  {
    name: "정민영",
    dept: "영어교육과",
    score: 19,
    rank: 5,
    grade: "A",
    letterGrade: "A0",
    strengths: [
      "자기효능감 및 귀인이론의 세부 요인을 학생 특성과 알맞게 대입하여 분석함",
      "AI를 사용한 프롬프트 입력과 피드백 보완 내역을 투명하게 수록함",
      "설계한 프로그램이 학교 현장에서 당장 작동 가능한 수준으로 현실적임"
    ],
    weaknesses: [
      "학습적인 면 외에 사회정서적(SEL) 관점에서의 깊이 있는 논의가 약간 부족함"
    ],
    opinion: "학습 동기 이론의 정석적인 적용과 현실감 있는 학급 지원 방안의 연결 고리가 훌륭한 보고서입니다."
  },
  {
    name: "양석진",
    dept: "체육학과",
    score: 19,
    rank: 5,
    grade: "A",
    letterGrade: "A0",
    strengths: [
      "기대-가치이론과 자기결정성이론을 통합하여 동기 결핍 메커니즘을 밝힘",
      "학습자 개인뿐만 아니라 학급 전체의 또래관계 역동을 중요한 요소로 짚어냄",
      "학습 동기 관점에서의 원인 해석이 대단히 명료하고 정교함"
    ],
    weaknesses: [
      "원인 분석의 탁월함에 비해 제시된 튜터링 프로그램의 디테일과 단계별 상세성이 다소 부족함"
    ],
    opinion: "체육학 분야의 긍정적 에너지와 교육심리학적 성찰이 조화를 이루며, 논리 구조가 돋보이는 훌륭한 과제입니다."
  },
  {
    name: "박하람",
    dept: "윤리교육과",
    score: 19,
    rank: 5,
    grade: "A",
    letterGrade: "A0",
    strengths: [
      "학습된 무기력, 자기효능감, 기대-가치이론 등의 이론적 핵심을 정확히 기술함",
      "학생의 '귀인 성향'에 포커스를 맞춰 내면의 인지적 문제에 잘 다가감",
      "학생을 도우려는 교사의 따뜻한 시각이 보고서 전반에 잘 투영됨"
    ],
    weaknesses: [
      "제시된 여러 지원 활동들이 독창적인 구성이기보다 기존 문헌에 많이 소개된 방식임"
    ],
    opinion: "정확한 개념 정의와 사례 분석을 보인 보고서로, 교육심리학적 학습자 이해도가 대단히 모범적입니다."
  },
  {
    name: "배준형",
    dept: "영어교육과",
    score: 18,
    rank: 9,
    grade: "B+",
    letterGrade: "B+",
    strengths: [
      "학습된 무기력의 발현 과정과 자기효능감 저하 원인을 탄탄하게 짚어냄",
      "교육심리학의 핵심 가설과 개념 설명의 논리가 깔끔하고 군더더기가 없음"
    ],
    weaknesses: [
      "구체적인 지원 전략 부분의 상세 행동 계획이 분석 분량에 비해 단순하게 나열됨",
      "학급 운영상의 구체적 예시가 다소 부족함"
    ],
    opinion: "이론에 대한 지식과 학술적 이해도는 최상위권에 속하나, 실천 프로그램의 완성도를 좀 더 끌어올릴 필요가 있습니다."
  },
  {
    name: "장한나",
    dept: "영어교육과",
    score: 18,
    rank: 9,
    grade: "B+",
    letterGrade: "B+",
    strengths: [
      "수행회피목표 지향성, 학습된 무기력, 자기개념을 구조적으로 잘 조합하여 민서를 평가함",
      "현상 이면의 인지적 성향 분석의 깊이가 상당함"
    ],
    weaknesses: [
      "제시된 정서 안정 프로그램 설계가 타 우수 보고서 대비 다소 전형적이고 아이디어가 평이함"
    ],
    opinion: "학습자 개별 특성 분석에 있어서는 매우 강점이 돋보이나, 해결 프로그램의 차별화가 조금 보완되면 더욱 우수해질 것입니다."
  },
  {
    name: "한채원",
    dept: "사회교육과",
    score: 18,
    rank: 9,
    grade: "B+",
    letterGrade: "B+",
    strengths: [
      "사회과 수업 중 발생할 수 있는 구체적인 시나리오를 적용해 현장감이 뛰어남",
      "학급 구성원들의 분위기와 학습 환경에 대한 면밀한 해석을 보여줌"
    ],
    weaknesses: [
      "교육심리학 핵심 이론을 실제 프로그램과 연결하여 뒷받침하는 깊이가 약간 아쉬움"
    ],
    opinion: "실제 교육 현장에서 일어날 법한 현실적 상황을 반영하여 대안의 타당성을 잘 검증한 보고서입니다."
  },
  {
    name: "이지암",
    dept: "무역학전공",
    score: 18,
    rank: 9,
    grade: "B+",
    letterGrade: "B+",
    strengths: [
      "자기결정성이론(관계성, 유능감, 자율성)을 밀도 있게 사례 분석에 적용함",
      "교사의 태도와 교실 분위기가 학생에게 미치는 환경적 영향 분석이 날카로움"
    ],
    weaknesses: [
      "지원 체계 구성의 단계별 타임라인과 구체적인 피드백 매뉴얼 등 실행 디테일이 부족함"
    ],
    opinion: "타 전공자임에도 불구하고 학습동기 관련 교육심리학 이론의 활용도가 매우 우수하며, 시각이 돋보입니다."
  },
  {
    name: "정은지",
    dept: "체육학과",
    score: 18,
    rank: 9,
    grade: "B+",
    letterGrade: "B+",
    strengths: [
      "자기효능감, 학습된 무기력, 귀인이론을 세 기둥으로 조화롭게 잘 배치해 서술함",
      "학습자의 심리적 상처와 무력감 요인을 공감하며 잘 찾아냄"
    ],
    weaknesses: [
      "보상 설계 및 멘토링 방안 등 제시된 대응 전략이 다소 평이하고 단순함",
      "교실 적용 시의 변수 대응 전략이 미진함"
    ],
    opinion: "교육학적 기초 지식이 보고서 전반에 잘 나타나 있으며, 전반적인 논리적 흐름이 안정감 있는 성실한 결과물입니다."
  },
  {
    name: "신도원",
    dept: "영어교육과",
    score: 17,
    rank: 14,
    grade: "B",
    letterGrade: "B0",
    strengths: [
      "자기효능감 공식과 학습된 무기력 극복 전략의 교과서적 기본기가 잘 작성됨",
      "신뢰할 만한 교육학 관련 국내외 참고문헌을 충실히 참고함"
    ],
    weaknesses: [
      "이론을 도식화하여 민서라는 특정 대상에 유연하게 변형 적용하기보다 보편적 설명에 치중함",
      "제시 프로그램의 실현 가능성이 약함"
    ],
    opinion: "작성 양식과 참조 성실성은 우수하나, 비판적인 교육학적 해설과 학생 맞춤형 창의적 대안 제시에 고민이 더 들어가면 좋겠습니다."
  },
  {
    name: "이시영",
    dept: "식품영양학과",
    score: 17,
    rank: 14,
    grade: "B",
    letterGrade: "B0",
    strengths: [
      "단발성 활동이 아닌 '4차시 연속 수업지도안'을 상세 기안하여 실천 의지를 보임",
      "전체 보고서의 물리적 분량과 구조를 짜임새 있게 작성하려는 노력이 역력함"
    ],
    weaknesses: [
      "원인 진단 파트에서 이론적 개념 설명이 긴 것에 비해 분석으로 이어지는 논리가 다소 끊김",
      "일부 문장 표현의 정합성이 떨어짐"
    ],
    opinion: "교실 적용 중심의 실용적 접근은 돋보이나, 진단 파트의 과학적 깊이와 논리 전개는 보완을 권장합니다."
  },
  {
    name: "진여선",
    dept: "윤리교육과",
    score: 16,
    rank: 16,
    grade: "C",
    letterGrade: "C+",
    strengths: [
      "자기효능감 회복을 위한 점진적 과제 부여 및 성공 경험 제공 아이디어가 적절함",
      "부여된 준거와 이론 정리는 매우 성실함"
    ],
    weaknesses: [
      "학습자 문제의 핵심 원인 분석과 대안적 정서 치유 활동 간의 유기적 상관관계가 약함",
      "보고서 파트들이 끊어져 읽힘"
    ],
    opinion: "이론 지식의 축적 수준은 우수하나, 문제를 진단하고 솔루션까지 도달하는 전 과정의 유기적 연결성(통합성)을 키우길 권장합니다."
  },
  {
    name: "조유나",
    dept: "영어교육과",
    score: 16,
    rank: 16,
    grade: "C",
    letterGrade: "C+",
    strengths: [
      "보고서의 도입부(서론)에서 본 문제 상황의 심각성과 교사의 사명감을 적확하게 제시함",
      "기본적인 교육심리학적 탐구 시각을 건전하게 지님"
    ],
    weaknesses: [
      "제시된 대응 프로그램이 느린학습자의 개인적 흥미나 강점 요인을 잘 활용하지 못하고 정형화됨",
      "심도 깊은 원인 천착이 아쉬움"
    ],
    opinion: "과제의 필수 구성 요소는 충실히 갖추었으나, 일반적인 논의 위주여서 개별화된 맞춤식 개입 전략의 질적 향상이 기대됩니다."
  },
  {
    name: "신태수",
    dept: "영어교육과",
    score: 16,
    rank: 16,
    grade: "C",
    letterGrade: "C+",
    strengths: [
      "민서의 미술적 강점을 살린 '미술 기반 사회정서학습(SEL) 놀이 프로그램'을 독창적으로 제안함",
      "아이디어 면에서 신선한 접근법을 보임"
    ],
    weaknesses: [
      "느린학습자(경계선 지능 포함)의 인지적 제약 요인을 설명하는 과정에서 일반화하기 어려운 개인적 편견이 개입됨",
      "핵심 동기 이론 기반의 근거가 약함"
    ],
    opinion: "창의적 접근은 훌륭했으나, 특수 아동이나 경계선 아동 연구 시 필요한 교육심리학적 객관성과 학술적 근거 확충이 필요합니다."
  },
  {
    name: "조세현",
    dept: "윤리교육과",
    score: 16,
    rank: 16,
    grade: "C",
    letterGrade: "C+",
    strengths: [
      "기대-가치이론을 통한 학습자의 동기 구조 분석이 깔끔하게 잘 묘사됨",
      "학교 현장의 극단적인 학업 경쟁 문화가 지닌 부작용을 비판적으로 잘 분석함"
    ],
    weaknesses: [
      "원인 진단이 환경 요인(경쟁 구도)에 지나치게 쏠려 정작 학습자의 인지적 왜곡 요인(귀인) 분석이 미흡함",
      "실천 프로그램 설계 비중이 적음"
    ],
    opinion: "사회/환경적 비판 시각은 훌륭하나 교육심리학 과제에 알맞도록 미시적인 학습자 개인 특성 분석과 구체적 멘토링 방안이 보강되어야 합니다."
  },
  {
    name: "김민근",
    dept: "체육학과",
    score: 15,
    rank: 20,
    grade: "D",
    letterGrade: "C0",
    strengths: [
      "과제 양식과 요구된 핵심 문헌 분량 요건을 충족함",
      "느린학습자에 대해 연민과 격려에 기반한 인간 중심적인 교육관을 보여줌"
    ],
    weaknesses: [
      "사용한 이론의 나열이 피상적이며, 민서의 행동 양태와 밀착해 분석하지 못함",
      "교실 적용 전략이 단순한 조언 수준으로 그침"
    ],
    opinion: "기본적인 가이드는 이행되었으나, A+ 수준의 보고서로 도약하기 위해서는 교육심리학 이론(자기효능감, 무기력 등)을 바탕으로 현상을 쪼개어 세밀하게 재조립하는 훈련이 필요합니다."
  },
  {
    name: "최서희",
    dept: "영어교육과",
    score: 15,
    rank: 20,
    grade: "D",
    letterGrade: "C0",
    strengths: [
      "자기효능감 공식과 수행회피목표 성향을 핵심 진단명으로 지목해 잘 서술함",
      "느린학습자 권리 옹호라는 긍정적인 가치지향적 목소리를 냄"
    ],
    weaknesses: [
      "전체 보고서의 분량이 타 과제에 비해 미흡하며, 논증이 다소 급하게 종결됨",
      "이론을 통한 정서 설계 과정에서 참고문헌의 지원이 매우 부족함"
    ],
    opinion: "학생에 대한 교육애는 돋보이나, 논리를 입증할 학술적 참고자료 활용과 구체적인 프로그램 타임라인 설계를 보충하여 학문적 완성도를 갖추어야 합니다."
  }
];

// 페이지가 로드되었을 때 실행할 초기화 함수
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // 학과 리스트를 자동으로 고유값 추출하여 드롭다운에 추가
  const deptSelect = document.getElementById("studentDept");
  const uniqueDepts = [...new Set(studentData.map(s => s.dept))].sort();
  
  uniqueDepts.forEach(dept => {
    const opt = document.createElement("option");
    opt.value = dept;
    opt.textContent = dept;
    deptSelect.appendChild(opt);
  });

  // 검색 폼 이벤트 리스너 등록
  const searchForm = document.getElementById("searchForm");
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    searchStudent();
  });

  // 본인 정보 닫기 및 재조회 이벤트 리스너 등록
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      // 폼 비우고 검색 전 뷰로 리셋
      document.getElementById("studentName").value = "";
      document.getElementById("studentDept").selectedIndex = 0;
      showView("search-view");
    });
  }

  // 탭 클릭 이벤트 리스너 등록
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const tabTarget = e.currentTarget.getAttribute("data-tab");
      
      // 활성 탭 버튼 스타일 업데이트
      tabButtons.forEach(b => b.classList.remove("active"));
      e.currentTarget.classList.add("active");

      // 탭 영역 표시 전환
      document.querySelectorAll(".tab-content").forEach(content => {
        content.classList.remove("active");
      });
      document.getElementById(tabTarget).classList.add("active");

      // 통계 탭이 열릴 경우 차트 드로잉
      if (tabTarget === "stats-tab") {
        renderStats();
      }
    });
  });

  // 아코디언 루브릭 이벤트 리스너 등록
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains("open");
      
      // 다른 아코디언 닫기
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("open"));
      
      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}

// 뷰 전환 도우미 (검색 전 뷰 / 결과 상세 뷰)
function showView(viewId) {
  const searchView = document.getElementById("search-view");
  const resultView = document.getElementById("result-view");

  if (viewId === "search-view") {
    searchView.style.display = "block";
    resultView.style.display = "none";
    // 성적 결과 지우기
    document.getElementById("result-card-container").innerHTML = "";
  } else {
    searchView.style.display = "none";
    resultView.style.display = "block";
  }
}

// 학생 성적 조회
function searchStudent() {
  const nameInput = document.getElementById("studentName").value.trim();
  const deptInput = document.getElementById("studentDept").value;
  const errorMsg = document.getElementById("search-error");

  errorMsg.style.display = "none";

  if (!nameInput) {
    showError("이름을 입력해주세요.");
    return;
  }
  if (!deptInput) {
    showError("학과를 선택해주세요.");
    return;
  }

  // 데이터 매칭 조회 (이름 공백 무시하고 확인)
  const matched = studentData.find(s => 
    s.name.replace(/\s+/g, "") === nameInput.replace(/\s+/g, "") && s.dept === deptInput
  );

  if (!matched) {
    showError("입력하신 정보와 일치하는 학생 데이터가 존재하지 않습니다. 이름 및 학과를 다시 확인해 주세요.");
    return;
  }

  // 성공 시 결과 렌더링 후 화면 전환
  renderIndividualResult(matched);
  showView("result-view");
}

function showError(msg) {
  const errorMsg = document.getElementById("search-error");
  errorMsg.textContent = msg;
  errorMsg.style.display = "block";
}

// 개별 성적 카드 렌더링
function renderIndividualResult(student) {
  const container = document.getElementById("result-card-container");
  
  // 강점 리스트 만들기
  const strengthsHTML = student.strengths.map(st => `
    <li class="feedback-item strength-item">
      <div class="feedback-icon-wrapper strength-icon-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="feedback-icon">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <span class="feedback-text">${st}</span>
    </li>
  `).join("");

  // 약점 리스트 만들기
  const weaknessesHTML = student.weaknesses.map(wk => `
    <li class="feedback-item weakness-item">
      <div class="feedback-icon-wrapper weakness-icon-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="feedback-icon">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <span class="feedback-text">${wk}</span>
    </li>
  `).join("");

  // 원형 점수 차트 SVG 변수 계산
  const scorePercent = (student.score / 20) * 100;
  const strokeDashoffset = 282.7 - (282.7 * scorePercent) / 100; // 반지름 45 기준 둘레 약 282.7

  container.innerHTML = `
    <!-- 상단 학생 요약 프로필 카드 -->
    <div class="glass-card profile-card">
      <div class="profile-header">
        <div>
          <span class="badge dept-badge">${student.dept}</span>
          <h2 class="profile-name">${student.name} 학생</h2>
        </div>
        <div class="badge rank-badge">석차 ${student.rank}위 / 21명</div>
      </div>
      
      <div class="score-display-wrapper">
        <!-- SVG 원형 프로그레스 -->
        <div class="circular-progress">
          <svg class="progress-ring" width="120" height="120">
            <circle class="progress-ring-bg" stroke="#1f293d" stroke-width="8" fill="transparent" r="45" cx="60" cy="60"/>
            <circle class="progress-ring-fill" stroke="url(#scoreGrad)" stroke-width="10" stroke-linecap="round" fill="transparent" r="45" cx="60" cy="60"
              style="stroke-dasharray: 282.7; stroke-dashoffset: ${strokeDashoffset};"
            />
            <defs>
              <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#8b5cf6" />
                <stop offset="100%" stop-color="#ec4899" />
              </linearGradient>
            </defs>
          </svg>
          <div class="circular-score-text">
            <span class="num">${student.score}</span>
            <span class="total">/ 20점</span>
          </div>
        </div>

        <div class="grade-badges">
          <div class="grade-box">
            <span class="label">PBL 등급</span>
            <span class="val color-grade-${student.grade}">${student.grade}</span>
          </div>
          <div class="grade-box">
            <span class="label">환산 학점</span>
            <span class="val color-grade-${student.grade}">${student.letterGrade}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 교수자 피드백 상세 카드 -->
    <div class="glass-card feedback-card">
      <h3 class="section-title">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="title-icon">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
        </svg>
        교수자 상세 피드백 의견
      </h3>

      <div class="feedback-sections">
        <div class="feedback-block">
          <h4 class="feedback-heading green-text">🟢 이 과제의 강점</h4>
          <ul class="feedback-list">
            ${strengthsHTML}
          </ul>
        </div>

        <div class="feedback-block">
          <h4 class="feedback-heading orange-text">🟡 향후 보완할 점</h4>
          <ul class="feedback-list">
            ${weaknessesHTML}
          </ul>
        </div>
      </div>

      <div class="opinion-block">
        <h4 class="opinion-heading">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="opinion-icon">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          종합의견
        </h4>
        <blockquote class="opinion-text">
          <span class="quote-mark">“</span>
          ${student.opinion}
          <span class="quote-mark">”</span>
        </blockquote>
      </div>
    </div>
  `;
}

// 전체 통계 대시보드 렌더링
function renderStats() {
  const statsContainer = document.getElementById("stats-dashboard");
  if (statsContainer.innerHTML.trim() !== "") {
    return; // 이미 그려져 있으면 재실행 차단
  }

  // 평균 점수 및 기본 정보 계산
  const totalStudents = studentData.length;
  const avgScore = (studentData.reduce((acc, curr) => acc + curr.score, 0) / totalStudents).toFixed(1);
  const maxScore = Math.max(...studentData.map(s => s.score));
  const minScore = Math.min(...studentData.map(s => s.score));

  // 등급별 학생 수 계산
  const gradeCounts = { S: 0, A: 0, "B+": 0, B: 0, C: 0, D: 0 };
  studentData.forEach(s => {
    if (gradeCounts[s.grade] !== undefined) {
      gradeCounts[s.grade]++;
    }
  });

  // 등급 분포 막대그래프 HTML 빌드
  const grades = ["S", "A", "B+", "B", "C", "D"];
  const maxGradeCount = Math.max(...Object.values(gradeCounts));
  
  let distributionHTML = "";
  grades.forEach(g => {
    const count = gradeCounts[g];
    const percentage = maxGradeCount > 0 ? (count / maxGradeCount) * 100 : 0;
    
    // 점수대 표시 
    let scoreRange = "";
    if (g === "S") scoreRange = "20점";
    else if (g === "A") scoreRange = "19점";
    else if (g === "B+") scoreRange = "18점";
    else if (g === "B") scoreRange = "17점";
    else if (g === "C") scoreRange = "16점";
    else if (g === "D") scoreRange = "15점";

    distributionHTML += `
      <div class="chart-row">
        <div class="chart-label">
          <span class="grade-label color-grade-${g}">${g}</span>
          <span class="range-label">${scoreRange}</span>
        </div>
        <div class="chart-bar-container">
          <div class="chart-bar-fill color-grade-${g}-bg" style="width: 0%;" data-width="${percentage}%">
            <span class="chart-bar-count">${count}명</span>
          </div>
        </div>
      </div>
    `;
  });

  // 교수자 선정 우수 과제 TOP 5 정보
  const topProjects = [
    { name: "김서하", desc: "생태학적 분석의 깊이 우수, 환경과 개인의 상호작용 관점 적용, 프로그램 설계 완성도 매우 높음" },
    { name: "박서연", desc: "연구 보고서 수준의 깊은 문헌 고찰, 미술전공 특성을 반영한 창의적 정서 지원전략(SEL) 개발" },
    { name: "김서원", desc: "학습동기 이론 적용의 정확성 최고 수준, 자기효능감·학습된 무기력·기대가치이론의 다차원적 통합" },
    { name: "임아현", desc: "교사 관점의 실제적 교실 지원 전략 수립, 원인 진단과 프로그램 설계 연결의 자연스러운 논리 구조" },
    { name: "정민영", desc: "학습동기 이론 기반의 균형 잡힌 원인 진단, AI 프롬프트 활용 내역의 성실한 반영, 현실감 있는 교실 설계" }
  ];

  const topProjectsHTML = topProjects.map((p, i) => `
    <div class="top-project-item">
      <div class="rank-num">${i+1}</div>
      <div class="project-content">
        <div class="student-info"><strong>${p.name}</strong> 학생 (${i === 4 ? "우수 그룹" : "최우수 그룹"})</div>
        <div class="project-desc">${p.desc}</div>
      </div>
    </div>
  `).join("");

  statsContainer.innerHTML = `
    <!-- 요약 스탯 카드 그리드 -->
    <div class="stats-grid">
      <div class="glass-card stat-card">
        <div class="stat-icon-wrapper violet-bg">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="stat-icon">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </div>
        <div class="stat-details">
          <span class="stat-num">${totalStudents}명</span>
          <span class="stat-label">총 평가 학생 수</span>
        </div>
      </div>

      <div class="glass-card stat-card">
        <div class="stat-icon-wrapper pink-bg">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="stat-icon">
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
        </div>
        <div class="stat-details">
          <span class="stat-num">${avgScore}점</span>
          <span class="stat-label">과제 평균 점수</span>
        </div>
      </div>

      <div class="glass-card stat-card">
        <div class="stat-icon-wrapper orange-bg">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="stat-icon">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        </div>
        <div class="stat-details">
          <span class="stat-num">${maxScore}점 / ${minScore}점</span>
          <span class="stat-label">최고점 / 최저점</span>
        </div>
      </div>
    </div>

    <!-- 등급 분포 차트 카드 -->
    <div class="glass-card chart-card">
      <h3 class="section-title">📊 PBL 등급별 인원 분포</h3>
      <div class="distribution-chart">
        ${distributionHTML}
      </div>
      <p class="chart-caption">* 본 평가는 20점 만점 기준의 절대평가 및 등급 환산 기준을 적용하였습니다.</p>
    </div>

    <!-- 교수자 선정 우수 사례 TOP 5 -->
    <div class="glass-card top-projects-card">
      <h3 class="section-title">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="title-icon yellow-stroke">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
        교수자 추천 우수 PBL 과제
      </h3>
      <div class="top-projects-list">
        ${topProjectsHTML}
      </div>
    </div>

    <!-- 인상 깊었던 연구/실천 유형 -->
    <div class="glass-card styles-card">
      <h3 class="section-title">💡 가장 인상적인 PBL 과제 유형</h3>
      <div class="table-wrapper">
        <table class="style-table">
          <thead>
            <tr>
              <th>유형</th>
              <th>특징</th>
              <th>대표 학생</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>연구논문형</strong></td>
              <td>학술 논문 포맷 준수, 방대한 문헌 활용</td>
              <td>박서연</td>
            </tr>
            <tr>
              <td><strong>교육심리 분석형</strong></td>
              <td>여러 학습 동기 이론의 심층 융합 분석</td>
              <td>김서원</td>
            </tr>
            <tr>
              <td><strong>종합설계형</strong></td>
              <td>생태학적 분석과 완성도 높은 프로그램 설계</td>
              <td>김서하</td>
            </tr>
            <tr>
              <td><strong>미술 기반 SEL</strong></td>
              <td>학습자의 미술적 취미를 자아 향상과 결합</td>
              <td>신태수</td>
            </tr>
            <tr>
              <td><strong>수업지도안 실천형</strong></td>
              <td>차시별 교실 튜터링 실제적 실천 계획 기획</td>
              <td>이시영</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;

  // 애니메이션 효과: 차트 막대를 순차적으로 채우기
  setTimeout(() => {
    const bars = statsContainer.querySelectorAll(".chart-bar-fill");
    bars.forEach(bar => {
      const targetWidth = bar.getAttribute("data-width");
      bar.style.width = targetWidth;
    });
  }, 100);
}
