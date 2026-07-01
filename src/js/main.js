/**
 * ==========================================
 * 1. GESTION DU CAROUSEL (NIKE STYLE)
 * ==========================================
 */
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.carousel-dot');
let carouselInterval;

function showSlide(index) {
    if (!slides.length) return; // Sécurité si pas de slides

    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    slides.forEach((slide, idx) => {
        const content = slide.querySelector('.slide-content');
        const bg = slide.querySelector('.slide-bg');
        const direction = slide.getAttribute('data-direction');

        if (idx === currentSlideIndex) {
            // Activer la slide
            slide.classList.remove('opacity-0', 'pointer-events-none', 'z-0');
            slide.classList.add('opacity-100', 'z-10');

            // Lancer l'animation cinétique décalée
            setTimeout(() => {
                if (bg) {
                    bg.classList.remove('translate-x-full', '-translate-x-full', 'translate-y-20', 'scale-110');
                    bg.classList.add('translate-x-0', 'translate-y-0', 'scale-100');
                }
                if (content) {
                    content.classList.remove('opacity-0', 'translate-x-16', '-translate-x-16', 'translate-y-16');
                    content.classList.add('opacity-100', 'translate-x-0', 'translate-y-0');
                }
            }, 50);
            
            // Mettre à jour le point (dot) actif
            if (dots[idx]) {
                dots[idx].classList.remove('w-2', 'bg-white/40');
                dots[idx].classList.add('w-8', 'bg-white');
            }
        } else {
            // Masquer la slide
            slide.classList.remove('opacity-100', 'z-10');
            slide.classList.add('opacity-0', 'pointer-events-none', 'z-0');

            if (content) {
                content.classList.remove('opacity-100', 'translate-x-0', 'translate-y-0');
                content.classList.add('opacity-0');
            }
            if (bg) {
                bg.classList.remove('translate-x-0', 'translate-y-0', 'scale-100');
            }

            // Repositionner hors-champ selon la direction configurée
            if (direction === 'right') {
                if (bg) bg.classList.add('translate-x-full', 'scale-100');
                if (content) content.classList.add('translate-x-16');
            }
            if (direction === 'left') {
                if (bg) bg.classList.add('-translate-x-full', 'scale-100');
                if (content) content.classList.add('-translate-x-16');
            }
            if (direction === 'bottom') {
                if (bg) bg.classList.add('translate-y-20', 'scale-110');
                if (content) content.classList.add('translate-y-16');
            }

            // Mettre à jour le point (dot) inactif
            if (dots[idx]) {
                dots[idx].classList.remove('w-8', 'bg-white');
                dots[idx].classList.add('w-2', 'bg-white/40');
            }
        }
    });
}

function nextSlide() { showSlide(currentSlideIndex + 1); resetAutoplay(); }
function prevSlide() { showSlide(currentSlideIndex - 1); resetAutoplay(); }
function goToSlide(index) { showSlide(index); resetAutoplay(); }

function resetAutoplay() { clearInterval(carouselInterval); startAutoplay(); }
function startAutoplay() { carouselInterval = setInterval(() => { showSlide(currentSlideIndex + 1); }, 6000); }


/**
 * ==========================================
 * 2. FILTRAGE DYNAMIQUE DES PRODUITS
 * ==========================================
 */
function filterProducts(category, subCategory = null) {
    const sectionTitle = document.querySelector('#shop h2');
    const sectionSubtitle = document.querySelector('#shop p');
    
    // Si on demande de tout afficher
    if (category === 'all') {
        if (subCategory) {
            // Cas spécial pour les boutons rapides du shop (ex: Tout -> Chaussures)
            const filtered = products.filter(p => p.subCategory.toLowerCase() === subCategory.toLowerCase());
            if (sectionTitle) sectionTitle.textContent = `Tous nos articles : ${subCategory}`;
            if (sectionSubtitle) sectionSubtitle.textContent = `Découvrez notre sélection globale de ${subCategory.toLowerCase()}.`;
            displayProducts(filtered);
        } else {
            if (sectionTitle) sectionTitle.textContent = "Articles Tendances";
            if (sectionSubtitle) sectionSubtitle.textContent = "Les accessoires les plus prisés du moment.";
            displayProducts(products);
        }
        return;
    }

    // Filtrage par catégorie principale (hommes, femmes, enfants)
    let filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    
    // Filtrage secondaire par sous-catégorie si spécifié
    if (subCategory) {
        filtered = filtered.filter(p => p.subCategory.toLowerCase() === subCategory.toLowerCase());
        if (sectionTitle) sectionTitle.textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} : ${subCategory}`;
        if (sectionSubtitle) sectionSubtitle.textContent = `Découvrez notre gamme de ${subCategory.toLowerCase()} pour un style impeccable.`;
    } else {
        if (sectionTitle) sectionTitle.textContent = `Collection ${category.charAt(0).toUpperCase() + category.slice(1)}`;
        if (sectionSubtitle) sectionSubtitle.textContent = `Tout le vestiaire et les indispensables de la gamme ${category}.`;
    }

    // Affichage des données filtrées
    displayProducts(filtered);

    // Déplacement fluide vers la boutique
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
}


/**
 * ==========================================
 * 3. MENUS ET INTERFACES (MOBILE & PANIER)
 * ==========================================
 */
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('-translate-x-full');
    }
}

function toggleCartDrawer(open) {
    const drawer = document.getElementById('cart-drawer');
    const container = document.getElementById('cart-container');
    
    if (drawer && container) {
        if (open) {
            drawer.classList.remove('opacity-0', 'pointer-events-none');
            container.classList.remove('translate-x-full');
        } else {
            drawer.classList.add('opacity-0', 'pointer-events-none');
            container.classList.add('translate-x-full');
        }
    }
}


/**
 * ==========================================
 * 4. FONCTION D'AFFICHAGE DU RENDU (GRID)
 * ==========================================
 */
function displayProducts(productsList) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (productsList.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fa-solid fa-box-open text-4xl text-slate-300 mb-3 block"></i>
                <p class="text-slate-500 font-medium">Aucun article disponible pour cette catégorie pour le moment.</p>
            </div>`;
        return;
    }

    grid.innerHTML = productsList.map(product => `
        <div class="group relative bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
            <div class="relative aspect-square w-full bg-slate-100 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500">
                ${product.badge ? `<span class="absolute top-3 left-3 bg-indigo-600 text-white font-semibold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm">${product.badge}</span>` : ''}
            </div>
            <div class="p-5 flex flex-col justify-between flex-grow">
                <div>
                    <span class="text-xs font-bold text-indigo-600 uppercase tracking-wider">${product.subCategory || 'Accessoires'}</span>
                    <h3 class="text-sm font-semibold text-slate-800 mt-1 line-clamp-2">${product.name}</h3>
                </div>
                <div class="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                    <span class="text-base font-black text-slate-900">${product.price.toFixed(2)} $</span>
                    <button class="bg-slate-900 hover:bg-indigo-600 text-white h-9 w-9 rounded-xl flex items-center justify-center transition-colors shadow-sm active:scale-95" title="Ajouter au panier">
                        <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}


// Démarrage initial automatique au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
    startAutoplay();
    // Affiche tous les produits par défaut au lancement si la variable globale existe
    if (typeof products !== 'undefined') {
        displayProducts(products);
    }
});

// Fonction d'affichage universelle dans la grille
function displayProducts(productsList) {
    const grid = document.getElementById("product-grid");
    if (!grid) return; // Évite les erreurs si la grille n'est pas sur la page actuelle

    // Nettoyer la grille avant injection
    grid.innerHTML = "";

    if (productsList.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12">
                <i class="fa-solid fa-box-open text-4xl text-slate-300 mb-3"></i>
                <p class="text-slate-500 text-sm font-medium">Aucun article ne correspond à cette catégorie pour le moment.</p>
            </div>
        `;
        return;
    }

    // Boucle sur chaque produit pour générer le code HTML aligné
    productsList.forEach(product => {
        const productCard = `
            <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 transition-all flex flex-col group">
                <!-- Zone Image -->
                <div class="relative pt-[125%] bg-slate-100 overflow-hidden">
                    <img src="${product.image}" alt="${product.name}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <span class="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                        ${product.subCategory}
                    </span>
                </div>
                
                <!-- Zone Infos -->
                <div class="p-5 flex flex-col flex-grow justify-between gap-4">
                    <div class="space-y-1.5">
                        <h3 class="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">${product.name}</h3>
                        <p class="text-xs text-slate-400 line-clamp-2 leading-relaxed font-light">${product.description}</p>
                    </div>
                    
                    <div class="flex items-center justify-between pt-2 border-t border-slate-50">
                        <span class="font-black text-sm text-slate-900">${product.price.toFixed(2)} $</span>
                        <button onclick="addToCart(${product.id})" class="bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-700 w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-95">
                            <i class="fa-solid fa-plus text-xs"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += productCard;
    });
}

// --- LOGIQUE MINI-PANIER SIMPLIFIÉE (POUR ASSURER LE FONCTIONNEMENT DES BOUTONS) ---
let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    cart.push(product);
    updateCartUI();
}

function updateCartUI() {
    const badge = document.getElementById("cart-badge");
    if (badge) badge.textContent = cart.length;
}

function toggleCartDrawer(open) {
    const drawer = document.getElementById("cart-drawer");
    const container = document.getElementById("cart-container");
    if (!drawer || !container) return;

    if (open) {
        drawer.classList.remove("opacity-0", "pointer-events-none");
        container.classList.remove("translate-x-full");
    } else {
        drawer.classList.add("opacity-0", "pointer-events-none");
        container.classList.add("translate-x-full");
    }
}