const data = [
  {
    "id": 1,
    "name": "티셔츠",
    "stock": 10,
    "isActive": true
  },
  {
    "id": 2,
    "name": "청바지",
    "stock": 0,
    "isActive": true
  },
  {
    "id": 3,
    "name": "모자",
    "stock": 5,
    "isActive": false
  },
  {
    "id": 4,
    "name": "운동화",
    "stock": 3,
    "isActive": true
  },
  {
    "id": 5,
    "name": "가방",
    "stock": 0,
    "isActive": false
  }
];

function getAvailableProducts(data) {
  return data
    .filter(item => item.stock > 0 && item.isActive === true);
}

module.exports = { getAvailableProducts, data };
