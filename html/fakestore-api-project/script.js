const API_URL = 'https://fakestoreapi.com/products';

const productGrid = document.getElementById('productGrid');
const statusText = document.getElementById('statusText');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const sortSelect = document.getElementById('sortSelect');
const reloadBtn = document.getElementById('reloadBtn');

let allProducts = [];

async function loadProducts() {
  statusText.textContent = 'Fetching products from Fake Store API...';
  productGrid.innerHTML = createSkeletonCards();

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('HTTP error: ' + response.status);
    }

    allProducts = await response.json();
    fillCategories(allProducts);
    renderProducts();
  } catch (error) {
    statusText.textContent = 'Unable to load products: ' + error.message;
    productGrid.innerHTML = '<p class="product-card">Check internet connection and try Reload Products.</p>';
  }
}

function fillCategories(products) {
  const selectedValue = categoryFilter.value;
  const categories = [...new Set(products.map((product) => product.category))].sort();

  categoryFilter.innerHTML = '<option value="all">All categories</option>';

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = titleCase(category);
    categoryFilter.appendChild(option);
  });

  categoryFilter.value = categories.includes(selectedValue) ? selectedValue : 'all';
}

function renderProducts() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortValue = sortSelect.value;

  let visibleProducts = allProducts.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchText);
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  visibleProducts = sortProducts(visibleProducts, sortValue);

  statusText.textContent = 'Showing ' + visibleProducts.length + ' of ' + allProducts.length + ' products.';

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = '<p class="product-card">No products found.</p>';
    return;
  }

  productGrid.innerHTML = visibleProducts.map((product, index) => {
    return `
      <article class="product-card" style="animation-delay: ${index * 0.05}s">
        <div class="product-image-wrap">
          <img class="product-image" src="${product.image}" alt="${product.title}" />
        </div>
        <h3>${product.title}</h3>
        <span class="category">${titleCase(product.category)}</span>
        <p class="description">${shorten(product.description, 110)}</p>
        <div class="card-footer">
          <span class="price">$${product.price.toFixed(2)}</span>
          <span class="rating">Rating ${product.rating.rate} (${product.rating.count})</span>
        </div>
      </article>
    `;
  }).join('');
}

function sortProducts(products, sortValue) {
  const copy = [...products];

  if (sortValue === 'price-low') {
    return copy.sort((a, b) => a.price - b.price);
  }

  if (sortValue === 'price-high') {
    return copy.sort((a, b) => b.price - a.price);
  }

  if (sortValue === 'rating-high') {
    return copy.sort((a, b) => b.rating.rate - a.rating.rate);
  }

  return copy;
}

function shorten(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }

  return text.slice(0, maxLength) + '...';
}

function titleCase(text) {
  return text
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function createSkeletonCards() {
  return `
    <p class="product-card">Loading product cards...</p>
    <p class="product-card">Please wait...</p>
    <p class="product-card">Reading JSON data...</p>
  `;
}

reloadBtn.addEventListener('click', loadProducts);
searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);
sortSelect.addEventListener('change', renderProducts);

loadProducts();
