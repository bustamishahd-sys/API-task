let productsSwiper;
//dark mode
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
themeToggle.addEventListener('click', () => {
    const newTheme = html.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(newTheme);
})
function applyTheme(theme) {
    if  (theme === 'dark') {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
    else {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
}
//mobile menu
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
})
//axios categories
const getCategories = async () => {
    const response = await axios.get('https://dummyjson.com/products/category-list');
    if (response.status === 200) {
        return response.data;}
}
const displayCategories = async () => {
    const categories = await getCategories();
    const categoriesList = categories.map(category => `<li onclick="displayProductsByCategory('${category}')" class="min-w-[180px] py-12 text-center font-bold text-gray-700 flex items-center justify-center rounded-xl bg-[#f6edea] cursor-pointer hover:shadow-md transition-all duration-300 swiper-slide">${category}</li>`).join('');
   document.querySelector('.categories .swiper-wrapper').innerHTML = categoriesList;}
   displayCategories();
//products by category
   const getProductsByCategory = async (category) => {
    const response = await axios.get(`https://dummyjson.com/products/category/${category}`);
    if (response.status === 200) {
        return response.data.products;
    }
   }
   const displayProductsByCategory = async (category) => {
    const products = await getProductsByCategory(category);
   const productsList = products.map(product => `
    <div class="swiper-slide">
        <div onclick="getProductDetails('${product.id}')" class="cursor-pointer group rounded-2xl bg-white overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">

        <div class="h-56 bg-[#f8f6f5] flex items-center justify-center overflow-hidden">
            <img 
                src="${product.thumbnail}" 
                alt="${product.title}"
                class="w-full h-full object-contain p-5 group-hover:scale-105 transition-transform duration-300"
            >
        </div>

        <div class="p-5">

            <h3 class="font-semibold text-base text-primary line-clamp-1 mb-4">
                ${product.title}
            </h3>

            <div class="flex items-center justify-between">

                <span class="font-bold text-lg">
                    $${product.price}
                </span>

                <span class="flex items-center gap-1 text-sm text-gray-500">
                    <i class="fa-solid fa-star text-yellow-400"></i>
                    ${product.rating}
                </span>

            </div>

        </div>
    </div>
    </div>
`).join('');
    document.querySelector('#products .swiper-wrapper').innerHTML = productsList;
if (productsSwiper) {productsSwiper.destroy(true, true);}
productsSwiper = new Swiper('.products-swiper', {slidesPerView: 5,spaceBetween: 16,freeMode: true,});}
    //swiper
    const categoriesSwiper = new Swiper('.categories-swiper', {slidesPerView: 4,spaceBetween: 16,freeMode: true,});
    //details
   async function getProductDetails(id) {
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        const product = response.data;
       document.querySelector("#productDetails").innerHTML = `
    <div class="grid md:grid-cols-2 gap-10 bg-white rounded-2xl p-8 shadow">

        <!-- Images -->
        <div>
            <img 
                src="${product.images[0]}" 
                alt="${product.title}"
                class="w-full h-96 object-contain bg-gray-50 rounded-xl"
            >
        </div>

        <!-- Product Info -->
        <div class="flex flex-col gap-5">

            <h2 class="text-primary">
                ${product.title}
            </h2>

            <p class="text-gray-600 leading-7">
                ${product.description}
            </p>

            <div class="flex justify-between items-center">
                <span class="font-semibold">
                    Stock:
                </span>

                <span>
                    ${product.stock}
                </span>
            </div>

        </div>

    </div>
`;}
const params = new URLSearchParams(window.location.search);
const id = params.get('id');
console.log(id);
getProductDetails(id);