const data = [
  {
    "name": "티셔츠",
    "price": 20000,
    "quantity": 2,
    "selected": true
  },
  {
    "name": "청바지",
    "price": 45000,
    "quantity": 1,
    "selected": false
  },
  {
    "name": "양말",
    "price": 3000,
    "quantity": 3,
    "selected": true
  },
  {
    "name": "모자",
    "price": 15000,
    "quantity": 1,
    "selected": true
  }
];

function getSelectedTotal(data) {
  return data
    .filter(item => item.selected === true)
    .map(item => item.price * item.quantity)
    .reduce((acc, cur) => acc + cur, 0);
}

module.exports = { getSelectedTotal, data };
