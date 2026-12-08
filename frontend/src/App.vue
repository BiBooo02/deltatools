<template>
  <div id="app">
    <!-- Navigation -->
    <nav
      v-if="route.path !== '/admin/dashboard'"
      class="navbar fixed w-full top-0 z-50"
      :class="{ 'navbar-scrolled': isScrolled }"
    >
      <div class="navbar-inner container mx-auto px-4 md:px-6">
        <a href="/" @click.prevent="router.push('/')" class="logo-link">
          <img
            src="/img/deltatoolslogo.png"
            alt="Delta Tools Logo - Profesionalni alati za farbanje i građevinske radove u Bosni i Hercegovini"
          />
        </a>
        <ul class="desktop-menu hidden md:flex">
          <li class="group">
            <a
              href="#"
              class="nav-link"
              @mouseenter="openDropdown()"
              @mouseleave="closeDropdown()"
            >
              Proizvodi
              <svg
                class="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 9l-7 7-7-7"
                ></path>
              </svg>
            </a>
            <div
              v-if="isDropdownOpen"
              ref="dropdownWrapper"
              class="dropdown-menu fixed md:absolute z-50 flex"
              @mouseenter="keepDropdownOpen()"
              @mouseleave="closeDropdown()"
              :style="dropdownMenuStyle"
            >
              <!-- Main categories - Alati -->
              <div class="w-56">
                <div
                  class="menu-main"
                  @mouseenter="
                    activeSubmenu = 'alati';
                    keepDropdownOpen();
                  "
                  @mouseleave="
                    setTimeout(() => {
                      if (!isDropdownOpen.value) activeSubmenu = null;
                    }, 100)
                  "
                  @click="handleProductFilter('alati')"
                >
                  Građevinski alati
                </div>

                <!-- Dynamic Main Categories -->
                <div
                  v-for="mainCat in dynamicMainCategories"
                  :key="mainCat.key"
                  class="menu-main"
                  @mouseenter="
                    activeSubmenu = mainCat.key;
                    keepDropdownOpen();
                  "
                  @mouseleave="
                    setTimeout(() => {
                      if (!isDropdownOpen.value) activeSubmenu = null;
                    }, 100)
                  "
                  @click="handleProductFilter(mainCat.key)"
                >
                  {{ mainCat.name }}
                </div>

                <!-- Premazi -->
                <div
                  class="menu-main"
                  @mouseenter="
                    activeSubmenu = 'premazi';
                    keepDropdownOpen();
                  "
                  @mouseleave="
                    setTimeout(() => {
                      if (!isDropdownOpen.value) activeSubmenu = null;
                    }, 100)
                  "
                  @click="handleProductFilter('premazi')"
                >
                  Premazi
                </div>
              </div>

              <!-- Alati subcategories side menu -->
              <div
                v-if="activeSubmenu === 'alati'"
                class="submenu flex"
                @mouseenter="
                  keepDropdownOpen();
                  activeSubmenu = 'alati';
                "
                @mouseleave="
                  setTimeout(() => {
                    if (!isDropdownOpen.value) activeSubmenu = null;
                  }, 100)
                "
              >
                <div
                  v-for="(chunk, chunkIndex) in chunkArray(
                    productsStore.alatiCategories,
                    10
                  )"
                  :key="chunkIndex"
                  class="w-56"
                >
                  <div v-for="cat in chunk" :key="cat.index">
                    <a
                      href="#"
                      @click.prevent="handleProductFilter('alati', cat.index)"
                      class="menu-item"
                    >
                      {{ cat.name }}
                    </a>
                  </div>
                </div>
              </div>

              <!-- Dynamic main categories subcategories -->
              <div
                v-if="
                  activeSubmenu &&
                  activeSubmenu !== 'alati' &&
                  activeSubmenu !== 'premazi'
                "
                class="submenu flex"
                @mouseenter="keepDropdownOpen()"
                @mouseleave="
                  setTimeout(() => {
                    if (!isDropdownOpen.value) activeSubmenu = null;
                  }, 100)
                "
              >
                <div
                  v-for="(chunk, chunkIndex) in chunkArray(
                    productsStore.getCategoriesForMain(activeSubmenu),
                    10
                  )"
                  :key="chunkIndex"
                  class="w-56"
                >
                  <div v-for="cat in chunk" :key="cat.index">
                    <a
                      href="#"
                      @click.prevent="
                        handleProductFilter(activeSubmenu, cat.index)
                      "
                      class="menu-item"
                    >
                      {{ cat.name }}
                    </a>
                  </div>
                </div>
              </div>

              <!-- Premazi main categories and subcategories side menu -->
              <div
                v-if="activeSubmenu === 'premazi'"
                class="submenu flex"
                @mouseenter="
                  keepDropdownOpen();
                  activeSubmenu = 'premazi';
                "
                @mouseleave="
                  setTimeout(() => {
                    if (!isDropdownOpen.value) activeSubmenu = null;
                  }, 100)
                "
              >
                <div class="w-56">
                  <div
                    v-for="cat in productsStore.premaziCategories"
                    :key="cat.key"
                    class="relative group/premazi"
                  >
                    <a
                      href="#"
                      @mouseenter="
                        showPremaziSubSub = cat.key;
                        keepDropdownOpen();
                      "
                      @mouseleave="
                        setTimeout(() => {
                          if (!isDropdownOpen.value) showPremaziSubSub = null;
                        }, 100)
                      "
                      @click.prevent="handleProductFilter('premazi', cat.key)"
                      class="menu-item"
                    >
                      {{ cat.name }}
                      <span class="float-right">&rsaquo;</span>
                    </a>
                  </div>
                </div>
                <div
                  v-if="showPremaziSubSub"
                  class="submenu w-56"
                  @mouseenter="
                    keepDropdownOpen();
                    showPremaziSubSub = showPremaziSubSub;
                  "
                  @mouseleave="
                    setTimeout(() => {
                      if (!isDropdownOpen.value) showPremaziSubSub = null;
                    }, 100)
                  "
                >
                  <div
                    v-for="sub in premaziSubmenus[showPremaziSubSub]"
                    :key="sub.key"
                  >
                    <a
                      href="#"
                      @click.prevent="
                        handleProductFilter(
                          'premazi',
                          showPremaziSubSub,
                          sub.key
                        )
                      "
                      class="menu-item"
                    >
                      {{ sub.name }}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li>
            <a
              href="#"
              @click.prevent="handleNavClick('about')"
              class="nav-link"
              >O nama</a
            >
          </li>
          <li>
            <a
              href="#"
              @click.prevent="handleNavClick('features')"
              class="nav-link"
              >Funkcije</a
            >
          </li>

          
          <li>
            <a
              href="#"
              @click.prevent="handleNavClick('contact')"
              class="nav-link"
              >Kontakt</a
            >
          </li>
        </ul>
        <div class="md:hidden flex items-center">
          <button
            type="button"
            class="hamburger"
            :class="{ active: mobileMenuOpen }"
            :aria-expanded="mobileMenuOpen"
            aria-label="Meni"
            @click="toggleMobileMenu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
      <a
        v-if="akcijaActive"
        href="/akcija"
        @click.prevent="router.push('/akcija')"
        class="action-line"
        aria-label="Pogledajte akciju"
      >
        <div class="action-marquee">
          <span v-for="n in 24" :key="n" class="action-item">
            AKCIJA <span class="action-sep">▲</span>
          </span>
        </div>
      </a>
    </nav>

    <!-- Mobile Menu -->
    <div
      v-if="route.path !== '/admin/dashboard'"
      class="mobile-menu"
      :class="{ active: mobileMenuOpen }"
    >
      <ul>
        <!-- PROIZVODI -->
        <li>
          <button
            class="w-full text-left px-4 py-2 font-bold"
            @click="mobileProductsOpen = !mobileProductsOpen"
          >
            Proizvodi
          </button>

          <ul v-if="mobileProductsOpen" class="pl-4">
            <!-- GRAĐEVINSKI ALATI -->
            <li>
              <div class="flex items-center justify-between pr-4">
                <button
                  class="font-semibold py-2"
                  @click="
                    mobileActiveMain =
                      mobileActiveMain === 'alati' ? null : 'alati'
                  "
                >
                  Građevinski alati
                </button>

                <a
                  href="#"
                  class="show-all"
                  @click.prevent="
                    handleProductFilter('alati');
                    closeMobileMenu();
                  "
                >
                  prikaži sve
                </a>
              </div>

              <ul v-if="mobileActiveMain === 'alati'" class="pl-4">
                <li
                  v-for="cat in productsStore.alatiCategories"
                  :key="cat.index"
                >
                  <a
                    href="#"
                    class="block py-2"
                    @click.prevent="
                      handleProductFilter('alati', cat.index);
                      closeMobileMenu();
                    "
                  >
                    {{ cat.name }}
                  </a>
                </li>
              </ul>
            </li>

            <!-- PREMAZI -->
            <li class="mt-2">
              <div class="flex items-center justify-between pr-4">
                <button
                  class="font-semibold py-2"
                  @click="
                    mobileActiveMain =
                      mobileActiveMain === 'premazi' ? null : 'premazi'
                  "
                >
                  Premazi
                </button>

                <a
                  href="#"
                  class="show-all"
                  @click.prevent="
                    handleProductFilter('premazi');
                    closeMobileMenu();
                  "
                >
                  prikaži sve
                </a>
              </div>

              <ul v-if="mobileActiveMain === 'premazi'" class="pl-4">
                <li
                  v-for="cat in productsStore.premaziCategories"
                  :key="cat.key"
                >
                  <button
                    class="block py-2 font-medium"
                    @click="
                      showPremaziSubSub =
                        showPremaziSubSub === cat.key ? null : cat.key
                    "
                  >
                    {{ cat.name }}
                  </button>

                  <ul v-if="showPremaziSubSub === cat.key" class="pl-4">
                    <li v-for="sub in premaziSubmenus[cat.key]" :key="sub.key">
                      <a
                        href="#"
                        class="block py-2"
                        @click.prevent="
                          handleProductFilter('premazi', cat.key, sub.key);
                          closeMobileMenu();
                        "
                      >
                        {{ sub.name }}
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <!-- O NAMA -->
        <li>
          <a
            href="#"
            @click.prevent="
              handleNavClick('about');
              closeMobileMenu();
            "
          >
            O nama
          </a>
        </li>
        <li>
          <a
            href="#"
            @click.prevent="handleNavClick('features')"
            >Funkcije</a
          >
        </li>
        

        <!-- KONTAKT -->
        <li>
          <a
            href="#"
            @click.prevent="
              handleNavClick('contact');
              closeMobileMenu();
            "
          >
            Kontakt
          </a>
        </li>
      </ul>
    </div>

    <!-- Main Content -->
    <router-view />
    
    <!-- Vercel Web Analytics -->
    <Analytics />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useProductsStore } from "./stores/products";
import { Analytics } from "@vercel/analytics/vue";

const router = useRouter();
const route = useRoute();
const productsStore = useProductsStore();

const mobileMenuOpen = ref(false);
const mobileProductsOpen = ref(false);
const mobileActiveMain = ref(null);
const isScrolled = ref(false);

// Dropdown state
const isDropdownOpen = ref(false);
const activeSubmenu = ref(null);
const showPremaziSubSub = ref(null);
const dropdownTimeout = ref(null);

const dropdownWrapper = ref(null);

// Computed property za dinamičke glavne kategorije (isključujući alati i premazi)
const dynamicMainCategories = computed(() => {
  return productsStore.mainCategories.filter((cat) => cat.key !== "alati");
});

const premaziSubmenus = computed(() => {
  const result = {};
  for (const cat of productsStore.premaziCategories) {
    result[cat.key] = productsStore.getPremaziSubcategories(cat.key);
  }
  return result;
});

function handleLogoError(event) {
  event.target.src = "/img/placeholder.jpg";
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value;
}

function closeMobileMenu() {
  mobileMenuOpen.value = false;
}

function handleScroll() {
  isScrolled.value = window.scrollY > 24;
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

function handleNavClick(sectionId) {
  if (route.path === "/") {
    scrollToSection(sectionId);
  } else {
    router.push({ path: "/", hash: `#${sectionId}` });
    setTimeout(() => scrollToSection(sectionId), 300);
  }
}

function closeAllDropdowns() {
  isDropdownOpen.value = false;
  activeSubmenu.value = null;
  showPremaziSubSub.value = null;
}

function handleProductFilter(type, categoryKey, subcategoryKey) {
  closeAllDropdowns();

  if (type === "alati") {
    if (categoryKey === undefined) {
      router.push({ path: "/products" });
    } else {
      router.push({ path: "/products", query: { category: categoryKey } });
    }
  } else if (type === "premazi") {
    if (categoryKey === undefined) {
      router.push({ path: "/premazi" });
    } else if (subcategoryKey === undefined) {
      router.push({ path: "/premazi", query: { material: categoryKey } });
    } else {
      router.push({
        path: "/premazi",
        query: { material: categoryKey, subcategory: subcategoryKey },
      });
    }
  } else {
    // Handle dynamic main categories
    if (categoryKey === undefined) {
      router.push({ path: "/products", query: { type: type } });
    } else {
      router.push({
        path: "/products",
        query: { type: type, category: categoryKey },
      });
    }
  }
}

function openDropdown() {
  isDropdownOpen.value = true;
  clearTimeout(dropdownTimeout.value);
}

function closeDropdown() {
  dropdownTimeout.value = setTimeout(() => {
    isDropdownOpen.value = false;
    activeSubmenu.value = null;
    showPremaziSubSub.value = null;
  }, 300);
}

function keepDropdownOpen() {
  clearTimeout(dropdownTimeout.value);
}

const akcijaActive = ref(false);

async function checkAkcija() {
  try {
    const res = await fetch("/api/akcija");
    if (!res.ok) return;
    const data = await res.json();
    akcijaActive.value = !!(
      data.aktivna &&
      (data.naslov || data.tekst || (data.slike && data.slike.length))
    );
  } catch {
    akcijaActive.value = false;
  }
}

onMounted(() => {
  checkAkcija();
  window.addEventListener("scroll", handleScroll);
  productsStore.loadProducts();
});

const dropdownMenuStyle = computed(() => {
  if (!dropdownWrapper.value) return {};

  if (window.innerWidth < 900) {
    return {
      left: "0",
      right: "0",
      width: "100vw",
      minWidth: "0",
      maxWidth: "100vw",
      position: "fixed",
    };
  }

  const rect = dropdownWrapper.value.getBoundingClientRect();
  if (rect.right > window.innerWidth - 20) {
    return {
      left: "auto",
      right: "0",
      minWidth: "700px",
    };
  }

  return { minWidth: "700px" };
});

// Function to split array into chunks
function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}
</script>

<style>
.navbar {
  background: var(--grain), var(--graphite);
  color: var(--plaster-2);
  border-bottom: 3px solid var(--red);
  transition: box-shadow 0.3s ease;
}

.navbar-scrolled {
  box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.6);
}

.navbar-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  height: calc(var(--header-h) - 3px);
}

.logo-link img {
  display: block;
  height: 4.25rem;
  width: auto;
  transition: transform 0.25s ease;
}

.logo-link:hover img {
  transform: scale(1.05);
}

.desktop-menu {
  align-items: center;
  gap: 2.5rem;
}

.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0.5rem 0;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  background: var(--yellow);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s ease;
}

.nav-link:hover::after {
  transform: scaleX(1);
}

/* Sale strip */
.action-line {
  display: block;
  overflow: hidden;
  white-space: nowrap;
  background: var(--red);
  color: #fff;
  border-top: 2px solid var(--graphite);
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.2rem;
  letter-spacing: 0.2em;
  padding: 0.2rem 0;
}

.action-line:hover {
  background: var(--yellow);
  color: var(--graphite);
}

.action-marquee {
  display: inline-block;
  animation: actionScroll 22s linear infinite;
}

.action-item {
  display: inline-block;
  padding: 0 1rem;
}

.action-sep {
  display: inline-block;
  margin-left: 2rem;
  font-size: 0.7em;
  color: var(--yellow);
  animation: actionSpin 2.4s ease-in-out infinite;
}

.action-line:hover .action-sep {
  color: var(--red);
}

@keyframes actionScroll {
  to {
    transform: translateX(-50%);
  }
}

@keyframes actionSpin {
  0%,
  60% {
    transform: rotate(0);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Dropdown */
.dropdown-menu {
  top: 100%;
  right: 1.5rem;
  max-width: calc(100vw - 3rem);
  background: var(--plaster-2);
  color: var(--ink);
  border: 2px solid var(--graphite);
  border-top: 6px solid var(--yellow);
  box-shadow: 10px 10px 0 rgba(21, 26, 24, 0.35);
  animation: dropdownSlide 0.2s ease;
}

.submenu {
  background: var(--plaster-2);
  border-left: 1px solid var(--line);
}

.menu-main,
.menu-item {
  display: block;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid var(--line);
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, padding-left 0.15s;
}

.menu-main {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 800;
  text-transform: uppercase;
}

.menu-item {
  font-size: 0.95rem;
}

.menu-main:hover,
.menu-item:hover {
  background: var(--graphite);
  color: var(--yellow);
  padding-left: 1.35rem;
}

@keyframes dropdownSlide {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
}

/* Mobile */
.hamburger {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 6px;
}

.hamburger span {
  width: 30px;
  height: 3px;
  background: var(--yellow);
  transition: transform 0.25s, opacity 0.25s;
}

.hamburger.active span:nth-child(1) {
  transform: translateY(9px) rotate(45deg);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
}

.hamburger.active span:nth-child(3) {
  transform: translateY(-9px) rotate(-45deg);
}

.mobile-menu {
  position: fixed;
  top: var(--header-h);
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  overflow-y: auto;
  background: var(--grain), var(--graphite);
  color: var(--plaster-2);
  transform: translateX(-100%);
  visibility: hidden;
  transition: transform 0.3s ease, visibility 0.3s;
}

.mobile-menu.active {
  transform: translateX(0);
  visibility: visible;
}

/* Leaves room for the sale strip, which sits under the header */
.mobile-menu > ul {
  padding: 2.75rem 0 2rem;
}

.mobile-menu li {
  border-bottom: 1px solid var(--graphite-3);
}

.mobile-menu a,
.mobile-menu button {
  display: block;
  width: 100%;
  padding: 1rem 1.25rem;
  text-align: left;
  font-size: 1.1rem;
}

.mobile-menu > ul > li > a,
.mobile-menu > ul > li > button {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 800;
  text-transform: uppercase;
}

.mobile-menu a:hover,
.mobile-menu button:hover {
  color: var(--yellow);
}

.mobile-menu a.show-all {
  width: auto;
  flex: none;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  color: var(--yellow);
}

@media (min-width: 768px) {
  .mobile-menu {
    display: none;
  }
}
</style>
