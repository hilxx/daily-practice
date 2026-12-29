const users = [
  { id: 1, name: '김철수', role: 'ADMIN', isActive: true },
  { id: 2, name: '이은정', role: 'USER', isActive: true },
  { id: 3, name: '박영희', role: 'ADMIN', isActive: false },
  { id: 4, name: '최민수', role: 'ADMIN', isActive: true },
  { id: 5, name: '정지수', role: 'USER', isActive: false }
];

function getActiveAdmins(users) {
  // TODO: 직접 구현하세요.
}

module.exports = { getActiveAdmins, users };
