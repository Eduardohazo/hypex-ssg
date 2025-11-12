const dropdownToggle = document.getElementById('dropdownToggle');
const dropdownList = document.getElementById('dropdownList');
const defaultComponentsList = document.getElementById('defaultComponents');
const optionalComponentsDiv = document.getElementById('optionalComponents');
const totalPriceDisplay = document.getElementById('totalPrice');
const componentsSection = document.getElementById('componentsSection');

let currentCategory = null;
let selectedOptional = new Set();
let categories = [];

const calculateTotal = () => {
  let total = 0;
  if (currentCategory) {
    total += currentCategory.defaultComponents.reduce((sum, comp) => sum + comp.price, 0);
    currentCategory.optionalComponents.forEach((comp, index) => {
      if (selectedOptional.has(index)) total += comp.price;
    });
  }
  totalPriceDisplay.textContent = total;
};

const loadCategoryDetails = async (id) => {
  // const res = await fetch(`http://localhost:3000/category/${id}`); // On development ***
  const res = await fetch(`https://wagos-design-price-quoter.onrender.com/category/${id}`); // On production ***
  currentCategory = await res.json();
  componentsSection.style.display = 'block';

  defaultComponentsList.innerHTML = '';
  currentCategory.defaultComponents.forEach(comp => {
    const li = document.createElement('li');
    li.className = 'main__list-item';
    li.textContent = `${comp.name} - $${comp.price} MXN`;
    defaultComponentsList.appendChild(li);
  });

  optionalComponentsDiv.innerHTML = '';
  selectedOptional.clear();

  currentCategory.optionalComponents.forEach((comp, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'main__checkbox-wrapper';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `opt-${index}`;
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) selectedOptional.add(index);
      else selectedOptional.delete(index);
      calculateTotal();
    });

    const label = document.createElement('label');
    label.htmlFor = `opt-${index}`;
    label.textContent = `${comp.name} - $${comp.price} MXN`;

    wrapper.appendChild(checkbox);
    wrapper.appendChild(label);
    optionalComponentsDiv.appendChild(wrapper);
  });

  calculateTotal();
};

const loadCategories = async () => {
  // const res = await fetch('http://localhost:3000/categories'); // On develoment ***
  const res = await fetch('https://wagos-design-price-quoter.onrender.com/categories'); // On production ***
  categories = await res.json();

  dropdownList.innerHTML = '';
  categories.forEach(cat => {
    const li = document.createElement('li');
    li.className = 'main__dropdown-item';
    li.textContent = cat.name;
    li.addEventListener('click', () => {
      dropdownToggle.textContent = cat.name;
      dropdownToggle.classList.remove('open');
      dropdownList.style.display = 'none';
      loadCategoryDetails(cat.id);
    });
    dropdownList.appendChild(li);
  });
};

dropdownToggle.addEventListener('click', () => {
  const isOpen = dropdownList.style.display === 'block';
  dropdownList.style.display = isOpen ? 'none' : 'block';
  dropdownToggle.classList.toggle('open', !isOpen);
});

document.addEventListener('click', (e) => {
  if (!document.getElementById('categoryDropdown').contains(e.target)) {
    dropdownList.style.display = 'none';
    dropdownToggle.classList.remove('open');
  }
});

loadCategories();
