const users = [
  { id: 1, name: '김씨', role: 'ADMIN', isActive: true },
  { id: 2, name: '이씨', role: 'USER', isActive: true },
  { id: 3, name: '박씨', role: 'ADMIN', isActive: false },
  { id: 4, name: '최씨', role: 'ADMIN', isActive: true },
  { id: 5, name: '정씨', role: 'USER', isActive: false }
];

function getActiveAdmins(users) {
  return users
    .filter(user => user.role === "ADMIN" && user.isActive === true)
    .map(user => user.name);
}

module.exports = { getActiveAdmins, users };
