// 1. 분위기에 맞는 고화질 정갈한 교회/기도 이미지 포함 더미 데이터 10개
let posts = [
  {
    id: 1,
    title: "상반기 취업 준비와 믿음의 중심 지키기",
    category: "개인기도",
    imgUrl: "https://images.unsplash.com/photo-1499209974431-9dac3ada00d7?w=600&q=80", // 성경책과 펜
    content: "1. 서류와 면접 과정 가운데 담대함을 주시고, 하나님의 인도하심을 신뢰하게 하소서.\n2. 바쁜 일정 속에서도 매일 말씀과 기도로 하나님과 동행하는 삶을 놓치지 않게 하소서.",
    date: "2026년 8월 24일",
    likes: 18
  },
  {
    id: 2,
    title: "12순 상반기 순 모임의 은혜와 영적 회복",
    category: "순기도",
    imgUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80", // 모여서 대화하는 청년들
    content: "1. 순모임 시간마다 마음을 열고 진솔한 나눔이 풍성하게 이루어지게 하소서.\n2. 직장과 학업으로 지친 순원들이 순모임을 통해 참된 안식과 회복을 경험하게 하소서.",
    date: "2026년 8월 22일",
    likes: 24
  },
  {
    id: 3,
    title: "4청년부 여름 수련회를 위한 집중 중보기도",
    category: "부서/교회",
    imgUrl: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&q=80", // 촛불/빛 기도
    content: "1. 준비하는 리더십들과 강사 목사님께 성령의 충만함을 더하여 주소서.\n2. 참석하는 모든 4청년부 청년들이 하나님을 인격적으로 만나고 영적 회복을 누리게 하소서.",
    date: "2026년 8월 20일",
    likes: 45
  },
  {
    id: 4,
    title: "직장 내 선한 영향력과 영육간의 건강",
    category: "개인기도",
    imgUrl: "",
    content: "1. 업무 스트레스 속에서도 기쁨을 잃지 않고 크리스천으로서 선한 영향력을 미치게 하소서.\n2. 만성 피로와 건강 문제를 도우시고 영육간에 강건함을 주소서.",
    date: "2026년 8월 18일",
    likes: 12
  },
  {
    id: 5,
    title: "국외 단기선교 팀원들의 안전과 사역",
    category: "선교/중보",
    imgUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80", // 아이들과 나눔
    content: "1. 선교지에서의 모든 일정 가운데 안전과 건강을 지켜주소서.\n2. 현지 주민들과 아이들에게 복음의 씨앗이 잘 뿌려지고 열매 맺게 하소서.",
    date: "2026년 8월 15일",
    likes: 31
  },
  {
    id: 6,
    title: "가족 구원과 가정 내 영적 평안을 위하여",
    category: "개인기도",
    imgUrl: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80", // 따뜻한 햇살
    content: "1. 아직 믿지 않는 부모님과 형제들에게 복음의 문이 열리게 하소서.\n2. 가정 안에 오해와 갈등이 사라지고 하나님의 평강이 가득하게 하소서.",
    date: "2026년 8월 12일",
    likes: 29
  },
  {
    id: 7,
    title: "새롭게 임명된 4청년부 순장님들을 위한 기도",
    category: "부서/교회",
    imgUrl: "",
    content: "1. 새롭게 섬기게 된 순장님들과 리더진에게 지혜와 사랑을 더하여 주소서.\n2. 섬기는 자리가 부담이 아닌 감사의 자리가 되게 하소서.",
    date: "2026년 8월 10일",
    likes: 22
  },
  {
    id: 8,
    title: "5순 순원들의 이직과 진로 결정을 위한 중보",
    category: "순기도",
    imgUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80", // 노트 작성
    content: "1. 진로 변경을 고민 중인 순원들에게 하나님의 선한 길을 보여주소서.\n2. 세상의 기준이 아닌 하나님의 뜻을 최우선으로 구하는 지혜를 주소서.",
    date: "2026년 8월 05일",
    likes: 15
  },
  {
    id: 9,
    title: "분당우리교회 이찬수 담임목사님과 교역자분들을 위하여",
    category: "부서/교회",
    imgUrl: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?w=600&q=80", // 강단/교회 분위기
    content: "1. 선포되시는 말씀마다 성령의 능력이 임하게 하시고 영육간의 강건함을 주소서.\n2. 4청년부를 담당하시는 교역자분들께 지혜와 성령의 충만함을 더하소서.",
    date: "2026년 8월 01일",
    likes: 50
  },
  {
    id: 10,
    title: "환우 청년들의 빠른 쾌유와 영적 회복",
    category: "선교/중보",
    imgUrl: "",
    content: "1. 질병과 질환으로 투병 중인 청년들에게 하나님 친히 치유의 손길을 얹어주소서.\n2. 병상에서도 하나님을 향한 신뢰와 소망을 잃지 않도록 붙들어 주소서.",
    date: "2026년 7월 28일",
    likes: 38
  }
];

let currentFilter = '전체';
let searchQuery = '';
let currentSort = 'latest';

const cardGrid = document.getElementById('cardGrid');
const writeModal = document.getElementById('writeModal');
const detailModal = document.getElementById('detailModal');
const themeToggleBtn = document.getElementById('themeToggleBtn');

// 2. 카드 렌더링
function renderPosts() {
  cardGrid.innerHTML = '';

  let result = posts.filter(post => {
    let matchesCategory = currentFilter === '전체' || post.category === currentFilter;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // 정렬 (최신순 / 아멘순)
  if (currentSort === 'likes') {
    result.sort((a, b) => b.likes - a.likes);
  } else {
    result.sort((a, b) => b.id - a.id);
  }

  if (result.length === 0) {
    cardGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-sub); padding: 4rem 0;">등록된 기도제목이 없습니다.</div>`;
    return;
  }

  result.forEach(post => {
    const card = document.createElement('div');
    card.className = 'card';

    const imgHTML = post.imgUrl 
      ? `<img src="${post.imgUrl}" class="card-thumb" alt="기도제목 이미지">` 
      : '';

    card.innerHTML = `
      ${imgHTML}
      <div class="card-body" onclick="openDetailModal(${post.id})">
        <div>
          <span class="card-tag">${post.category}</span>
          <h3 class="card-title">${post.title}</h3>
        </div>
        <div class="card-footer">
          <span>${post.date}</span>
          <button class="like-btn" onclick="toggleLike(event, ${post.id})">
            🙏 아멘 ${post.likes}
          </button>
        </div>
      </div>
    `;

    cardGrid.appendChild(card);
  });
}

// 3. 아멘 (좋아요/동역) 클릭
function toggleLike(event, postId) {
  event.stopPropagation();
  const post = posts.find(p => p.id === postId);
  if (post) {
    post.likes += 1;
    renderPosts();
  }
}

// 4. 검색 & 필터 & 정렬
function handleSearch() {
  searchQuery = document.getElementById('searchInput').value;
  renderPosts();
}

function filterPosts(category) {
  currentFilter = category;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.innerText.includes(category));
  });
  renderPosts();
}

function handleSort() {
  currentSort = document.getElementById('sortSelect').value;
  renderPosts();
}

// 5. 다크모드 토글
themeToggleBtn.onclick = () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggleBtn.innerText = isDark ? '☀️ 라이트모드' : '🌙 다크모드';
};

// 6. 모달 제어
document.getElementById('openWriteModalBtn').onclick = () => writeModal.classList.add('active');

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

window.onclick = (event) => {
  if (event.target.classList.contains('modal-overlay')) {
    event.target.classList.remove('active');
  }
};

document.getElementById('writeForm').onsubmit = (e) => {
  e.preventDefault();

  const title = document.getElementById('postTitle').value.trim();
  const category = document.getElementById('postCategory').value;
  const imgUrl = document.getElementById('postImgUrl').value.trim();
  const content = document.getElementById('postContent').value.trim();

  if (!title || !category || !content) {
    alert("제목, 카테고리, 기도 내용을 입력해주세요.");
    return;
  }

  const today = new Date();
  const dateStr = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;

  posts.unshift({
    id: Date.now(),
    title,
    category,
    imgUrl,
    content,
    date: dateStr,
    likes: 0
  });

  document.getElementById('writeForm').reset();
  closeModal('writeModal');
  renderPosts();
};

// 7. 상세보기 모달
function openDetailModal(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;

  const detailImg = document.getElementById('detailImg');
  if (post.imgUrl) {
    detailImg.src = post.imgUrl;
    detailImg.style.display = 'block';
  } else {
    detailImg.style.display = 'none';
  }

  document.getElementById('detailCategory').innerText = post.category;
  document.getElementById('detailTitle').innerText = post.title;
  document.getElementById('detailDate').innerText = post.date;
  document.getElementById('detailContent').innerText = post.content;

  detailModal.classList.add('active');
}

// 최초 실행
renderPosts();