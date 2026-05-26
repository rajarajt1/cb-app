class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    return this;
  }

  sort() {
    return this;
  }

  paginate() {
    return this;
  }
}

module.exports = APIFeatures;
