// 为不同楼栋徽章应用颜色（融合之前的 buildingData 配色）
const buildingPalette = {
  A: { bg: '#e5f89e', color: '#667a0d' },
  B: { bg: '#ffd5db', color: '#d05a63' },
  C: { bg: '#ffe0e8', color: '#d26782' },
  D: { bg: '#dfccff', color: '#8b5ed5' },
  E: { bg: '#c9f0ff', color: '#2b91b9' },
  F: { bg: '#ffe2c9', color: '#d07a2f' },
  J: { bg: '#b4f2e1', color: '#24886a' },
  Y: { bg: '#fffdb8', color: '#b2a000' }
};

document.querySelectorAll('.building-card').forEach(card => {
  const letter = card.dataset.letter;
  const badge = card.querySelector('.badge');
  if (!badge || !letter || !buildingPalette[letter]) return;
  const { bg, color } = buildingPalette[letter];
  badge.style.background = bg;
  badge.style.color = color;
  badge.style.borderColor = color;

  // 为 A 栋的绿色徽章添加点击跳转到导航页（不改变视觉，只增加交互）
  if (letter === 'A') {
    badge.style.cursor = 'pointer';
    badge.addEventListener('click', () => {
      window.location.href = 'navigation.html';
    });
  }
});

// 搜索框：输入“a栋”并点击搜索按钮时跳转到导航页面
const searchInput = document.querySelector('.search-input');
const searchButton = document.querySelector('.search-action');

function handleSearch() {
  if (!searchInput) return;
  const value = searchInput.value.trim();
  if (!value) return;
  const normalized = value.toLowerCase();
  if (normalized.includes('a栋') || normalized === 'a' || normalized === 'a dong') {
    window.location.href = 'navigation.html';
  }
}

if (searchButton) {
  searchButton.addEventListener('click', handleSearch);
}

if (searchInput) {
  searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  });
}

