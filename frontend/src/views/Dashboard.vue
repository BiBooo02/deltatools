<template>
  <div class="admin surface-dark">
    <!-- Header -->
    <header class="admin-bar">
      <div class="container mx-auto px-4 md:px-6 py-3 flex flex-wrap justify-between items-center gap-3">
        <router-link to="/" class="flex items-center gap-3">
          <img src="/img/deltatoolslogo.png" alt="Delta Tools" class="h-12 w-auto" />
          <h1 class="text-2xl font-black uppercase leading-none">Admin panel</h1>
        </router-link>
        <nav class="admin-nav">
          <a href="#akcija" @click.prevent="goTo('akcija')">Akcija</a>
          <a href="#kategorije" @click.prevent="goTo('kategorije')">Kategorije</a>
          <a href="#novi-proizvod" @click.prevent="goTo('novi-proizvod')">Novi proizvod</a>
          <a href="#proizvodi" @click.prevent="goTo('proizvodi')">Proizvodi</a>
          <a href="#glavne" @click.prevent="goTo('glavne')">Glavne kategorije</a>
        </nav>
        <button @click="handleLogout" class="btn btn-red !py-2 !text-base">
          Odjavi se
        </button>
      </div>
    </header>

    <div class="container mx-auto px-4 md:px-6 py-8">
      <div id="akcija" class="scroll-mt-24">
        <AkcijaEditor />
      </div>

      <!-- Category Management Section -->
      <div id="kategorije" class="panel">
        <h2 class="panel-title">
          Upravljanje kategorijama
        </h2>

        <div class="grid md:grid-cols-4 gap-6">
          <!-- Add Main Category -->
          <div class="space-y-4">
            <h3 class="panel-sub">
              Dodaj glavnu kategoriju
            </h3>
            <form @submit.prevent="handleAddMainCategory" class="space-y-3">
              <input
                v-model="newMainCategory.name"
                type="text"
                placeholder="Naziv kategorije (npr. Alati)"
                class="field"
                required
              />
              <input
                v-model="newMainCategory.key"
                type="text"
                placeholder="Ključ (npr. alati)"
                class="field"
                required
              />
              <button
                type="submit"
                :disabled="addingCategory"
                class="btn w-full"
              >
                {{
                  addingCategory ? "Dodavanje..." : "Dodaj glavnu kategoriju"
                }}
              </button>
            </form>
            <div
              v-if="categoryMessage"
              class="text-sm"
              :class="
                categoryMessage.type === 'success'
                  ? 'text-green-400'
                  : 'text-red-400'
              "
            >
              {{ categoryMessage.text }}
            </div>
          </div>

          <!-- Add Subcategory for Main Category -->
          <div class="space-y-4">
            <h3 class="panel-sub">
              Dodaj potkategoriju
            </h3>
            <form @submit.prevent="handleAddSubcategory" class="space-y-3">
              <select
                v-model="newSubcategory.mainCategoryKey"
                class="field"
                required
              >
                <option value="">Izaberite glavnu kategoriju</option>
                <option
                  v-for="mainCat in productsStore.mainCategories"
                  :key="mainCat.key"
                  :value="mainCat.key"
                >
                  {{ mainCat.name }}
                </option>
              </select>
              <input
                v-model="newSubcategory.name"
                type="text"
                placeholder="Naziv potkategorije (npr. Četke i Valjci)"
                class="field"
                required
              />
              <button
                type="submit"
                :disabled="addingCategory"
                class="btn w-full"
              >
                {{ addingCategory ? "Dodavanje..." : "Dodaj potkategoriju" }}
              </button>
            </form>
            <div
              v-if="categoryMessage"
              class="text-sm"
              :class="
                categoryMessage.type === 'success'
                  ? 'text-green-400'
                  : 'text-red-400'
              "
            >
              {{ categoryMessage.text }}
            </div>
          </div>

          <!-- Add Premazi Material -->
          <div class="space-y-4">
            <h3 class="panel-sub">
              Dodaj materijal premaza
            </h3>
            <form @submit.prevent="handleAddPremaziMaterial" class="space-y-3">
              <input
                v-model="newPremaziMaterial.name"
                type="text"
                placeholder="Naziv materijala"
                class="field"
                required
              />
              <input
                v-model="newPremaziMaterial.key"
                type="text"
                placeholder="Ključ (npr. metal, drvo)"
                class="field"
                required
              />
              <button
                type="submit"
                :disabled="addingCategory"
                class="btn w-full"
              >
                {{ addingCategory ? "Dodavanje..." : "Dodaj materijal" }}
              </button>
            </form>
            <div
              v-if="categoryMessage"
              class="text-sm"
              :class="
                categoryMessage.type === 'success'
                  ? 'text-green-400'
                  : 'text-red-400'
              "
            >
              {{ categoryMessage.text }}
            </div>
          </div>

          <!-- Add Premazi Subcategory -->
          <div class="space-y-4">
            <h3 class="panel-sub">
              Dodaj potkategoriju premaza
            </h3>
            <form
              @submit.prevent="handleAddPremaziSubcategory"
              class="space-y-3"
            >
              <select
                v-model="newPremaziSubcategory.materialKey"
                class="field"
                required
              >
                <option value="">Izaberite materijal</option>
                <option
                  v-for="material in productsStore.premaziCategories"
                  :key="material.key"
                  :value="material.key"
                >
                  {{ material.name }}
                </option>
              </select>
              <input
                v-model="newPremaziSubcategory.name"
                type="text"
                placeholder="Naziv potkategorije"
                class="field"
                required
              />
              <input
                v-model="newPremaziSubcategory.key"
                type="text"
                placeholder="Ključ potkategorije"
                class="field"
                required
              />
              <button
                type="submit"
                :disabled="addingCategory"
                class="btn w-full"
              >
                {{ addingCategory ? "Dodavanje..." : "Dodaj potkategoriju" }}
              </button>
            </form>
            <div
              v-if="categoryMessage"
              class="text-sm"
              :class="
                categoryMessage.type === 'success'
                  ? 'text-green-400'
                  : 'text-red-400'
              "
            >
              {{ categoryMessage.text }}
            </div>
          </div>
        </div>
      </div>

      <!-- Add Product Section -->
      <div id="novi-proizvod" class="panel">
        <h2 class="panel-title">Dodaj novi proizvod</h2>

        <form @submit.prevent="handleAddProduct" class="space-y-4">
          <!-- Product Type Selection -->
          <div>
            <label for="product-type" class="field-label"
              >Tip proizvoda</label
            >
            <select
              id="product-type"
              v-model="form.productType"
              class="field"
              required
            >
              <option value="">Izaberite tip proizvoda</option>
              <option
                v-for="mainCat in productsStore.mainCategories"
                :key="mainCat.key"
                :value="mainCat.key"
              >
                {{ mainCat.name }}
              </option>
              <option value="premazi">Premazi</option>
            </select>
          </div>

          <!-- Alati-like Category Selection -->
          <div
            v-if="form.productType && form.productType !== 'premazi'"
            class="space-y-4"
          >
            <div>
              <label for="category" class="field-label"
                >Kategorija</label
              >
              <select
                id="category"
                v-model="form.alatiCategory"
                class="field"
                required
              >
                <option value="">Izaberite kategoriju</option>
                <option
                  v-for="category in productsStore.getCategoriesForMain(
                    form.productType
                  )"
                  :key="category.index"
                  :value="category.index"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>

            <!-- Alati Form Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="naziv" class="field-label">Naziv</label>
                <input
                  id="naziv"
                  v-model="form.alati.naziv"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="dimenzije" class="field-label"
                  >Dimenzije</label
                >
                <input
                  id="dimenzije"
                  v-model="form.alati.dimenzije"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="jedinica_mere" class="field-label"
                  >Jedinica mere</label
                >
                <input
                  id="jedinica_mere"
                  v-model="form.alati.jedinica_mere"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="kolicina_u_pakovanju" class="field-label"
                  >Količina u pakovanju</label
                >
                <input
                  id="kolicina_u_pakovanju"
                  v-model="form.alati.kolicina_u_pakovanju"
                  type="number"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="transportno_pakovanje" class="field-label"
                  >Transportno pakovanje</label
                >
                <input
                  id="transportno_pakovanje"
                  v-model="form.alati.transportno_pakovanje"
                  type="number"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="sifra_artikla" class="field-label"
                  >Šifra artikla</label
                >
                <input
                  id="sifra_artikla"
                  v-model="form.alati.sifra_artikla"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div class="md:col-span-2">
                <label for="slika" class="field-label"
                  >Slika (putanja ili URL)</label
                >
                <input
                  id="slika"
                  v-model="form.alati.slika"
                  type="text"
                  class="field"
                />
              </div>
            </div>
          </div>

          <!-- Premazi Form -->
          <div v-if="form.productType === 'premazi'" class="space-y-4">
            <div>
              <label for="premazi-category" class="field-label"
                >Tip premaza</label
              >
              <select
                id="premazi-category"
                v-model="form.premaziCategory"
                class="field"
                required
              >
                <option value="">Izaberite tip premaza</option>
                <option
                  v-for="category in productsStore.premaziCategories"
                  :key="category.key"
                  :value="category.key"
                >
                  {{ category.name }}
                </option>
              </select>
            </div>

            <div v-if="form.premaziCategory">
              <label for="premazi-subcategory" class="field-label"
                >Kategorija premaza</label
              >
              <select
                id="premazi-subcategory"
                v-model="form.premaziSubcategory"
                class="field"
                required
              >
                <option value="">Izaberite kategoriju</option>
                <option
                  v-for="subcategory in premaziSubcategories"
                  :key="subcategory.key"
                  :value="subcategory.key"
                >
                  {{ subcategory.name }}
                </option>
              </select>
            </div>

            <!-- Premazi Form Fields -->
            <div
              v-if="form.premaziSubcategory"
              class="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div>
                <label for="premaz-naziv" class="field-label"
                  >Naziv</label
                >
                <input
                  id="premaz-naziv"
                  v-model="form.premazi.naziv"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="premaz-tip" class="field-label"
                  >Tip</label
                >
                <input
                  id="premaz-tip"
                  v-model="form.premazi.tip"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="premaz-boja" class="field-label"
                  >Boja</label
                >
                <input
                  id="premaz-boja"
                  v-model="form.premazi.boja"
                  type="text"
                  class="field"
                  required
                />
              </div>
              <div>
                <label for="premaz-temperatura" class="field-label"
                  >Temperatura (opciono)</label
                >
                <input
                  id="premaz-temperatura"
                  v-model="form.premazi.temperatura"
                  type="text"
                  class="field"
                  placeholder="npr. do 350°C"
                />
              </div>
              <div class="md:col-span-2">
                <label for="premaz-svojstva" class="field-label"
                  >Svojstva (razdvojite zarezom)</label
                >
                <textarea
                  id="premaz-svojstva"
                  v-model="form.premazi.svojstva"
                  class="field"
                  rows="3"
                  placeholder="npr. Otpornost na koroziju, Dobra pokrivnost, Brzo sušenje"
                ></textarea>
              </div>
              <div class="md:col-span-2">
                <label for="premaz-primenjuje-se" class="field-label"
                  >Primenjuje se (razdvojite zarezom)</label
                >
                <textarea
                  id="premaz-primenjuje-se"
                  v-model="form.premazi.primenjuje_se"
                  class="field"
                  rows="3"
                  placeholder="npr. Metalne konstrukcije, Mašine, Oprema"
                ></textarea>
              </div>
              <div class="md:col-span-2">
                <label for="premaz-slika" class="field-label"
                  >Slika (putanja ili URL)</label
                >
                <input
                  id="premaz-slika"
                  v-model="form.premazi.slika"
                  type="text"
                  class="field"
                />
              </div>
            </div>
          </div>

          <div class="md:col-span-2">
            <button
              type="submit"
              :disabled="productsStore.loading"
              class="btn w-full"
            >
              {{ productsStore.loading ? "Dodavanje..." : "Dodaj proizvod" }}
            </button>
          </div>
        </form>

        <div v-if="successMessage" class="text-green-500 text-center mt-4">
          {{ successMessage }}
        </div>
      </div>

      <!-- Products List -->
      <div id="proizvodi" class="panel">
        <h2 class="panel-title">
          Upravljanje proizvodima
        </h2>

        <div v-if="productsStore.loading" class="text-center text-white">
          Učitavanje proizvoda...
        </div>

        <div v-else-if="productsStore.error" class="text-red-500 text-center">
          {{ productsStore.error }}
        </div>

        <div v-else class="space-y-4">
          <!-- Display all main categories (alati-like) -->
          <div
            v-for="mainCat in productsStore.mainCategories"
            :key="mainCat.key"
            class="mb-8"
          >
            <div v-if="productsStore.products?.[mainCat.key]">
              <h3 class="text-3xl font-black uppercase mb-4 text-yellow-300">
                {{ mainCat.name }}
              </h3>

              <div
                v-for="(category, categoryIndex) in productsStore.products[
                  mainCat.key
                ]"
                :key="categoryIndex"
                class="border border-white/10 bg-black/25 p-4 mb-4"
              >
                <div class="flex justify-between items-center mb-3">
                  <h4 class="panel-sub">
                    {{ category.kategorija }}
                  </h4>
                  <button
                    @click="handleDeleteSubcategory(mainCat.key, categoryIndex)"
                    class="link-delete"
                  >
                    Obriši kategoriju
                  </button>
                </div>

                <div
                  class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  <div
                    v-for="product in category.artikli"
                    :key="product.id"
                    class="bg-white/5 border-l-4 border-white/20 hover:border-yellow-300 transition-colors p-4"
                  >
                    <div class="flex justify-between items-start gap-3 mb-2">
                      <h5 class="font-medium text-white">
                        {{ product.naziv }}
                      </h5>
                      <button
                        @click="handleDeleteProduct(mainCat.key, product.id)"
                        class="link-delete"
                      >
                        Obriši
                      </button>
                    </div>
                    <p class="text-sm text-gray-300">
                      Dimenzije: {{ product.dimenzije }}
                    </p>
                    <p class="text-sm text-gray-300">
                      Šifra: {{ product.sifra_artikla }}
                    </p>
                    <p class="text-sm text-gray-300">
                      Količina: {{ product.kolicina_u_pakovanju }}
                      {{ product.jedinica_mere }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Premazi Products -->
          <div v-if="productsStore.products?.premazi" class="mb-8">
            <h3 class="text-3xl font-black uppercase mb-4 text-yellow-300">Premazi</h3>

            <div
              v-for="(material, materialKey) in productsStore.products.premazi"
              :key="materialKey"
              class="border border-white/10 bg-black/25 p-4 mb-4"
            >
              <h4 class="text-lg font-semibold mb-3 text-yellow-400">
                {{ materialKey.charAt(0).toUpperCase() + materialKey.slice(1) }}
              </h4>

              <div
                v-for="(category, categoryKey) in material.kategorije"
                :key="categoryKey"
                class="mb-4"
              >
                <h5 class="text-md font-semibold mb-2 text-gray-300">
                  {{ category.naziv }}
                </h5>

                <div
                  class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  <div
                    v-for="product in category.proizvodi"
                    :key="product.id"
                    class="bg-white/5 border-l-4 border-white/20 hover:border-yellow-300 transition-colors p-4"
                  >
                    <div class="flex justify-between items-start gap-3 mb-2">
                      <h6 class="font-medium text-white">
                        {{ product.naziv }}
                      </h6>
                      <button
                        @click="handleDeleteProduct('premazi', product.id)"
                        class="link-delete"
                      >
                        Obriši
                      </button>
                    </div>
                    <p class="text-sm text-gray-300">Tip: {{ product.tip }}</p>
                    <p class="text-sm text-gray-300">
                      Boja: {{ product.boja }}
                    </p>
                    <p v-if="product.temperatura" class="text-sm text-gray-300">
                      Temperatura: {{ product.temperatura }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Categories List -->
      <div id="glavne" class="panel">
        <h2 class="panel-title">Glavne kategorije</h2>
        <ul>
          <li
            v-for="category in mainCategories"
            :key="category.key"
            class="flex justify-between items-center gap-3 py-2 border-b border-white/10"
          >
            {{ category.name }}
            <button
              @click="deleteMainCategory(category)"
              class="link-delete"
            >
              Obriši
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useProductsStore } from "../stores/products";
import axios from "axios";
import AkcijaEditor from "../components/AkcijaEditor.vue";

const router = useRouter();
const authStore = useAuthStore();
const productsStore = useProductsStore();

const form = reactive({
  productType: "",
  alatiCategory: "",
  premaziCategory: "",
  premaziSubcategory: "",
  alati: {
    naziv: "",
    dimenzije: "",
    jedinica_mere: "",
    kolicina_u_pakovanju: "",
    transportno_pakovanje: "",
    sifra_artikla: "",
    slika: "",
  },
  premazi: {
    naziv: "",
    tip: "",
    boja: "",
    temperatura: "",
    svojstva: "",
    primenjuje_se: "",
    slika: "",
  },
});

const successMessage = ref("");
const addingCategory = ref(false);
const categoryMessage = ref(null);

const newMainCategory = reactive({
  name: "",
  key: "",
});

const newSubcategory = reactive({
  mainCategoryKey: "",
  name: "",
});

const newPremaziMaterial = reactive({
  name: "",
  key: "",
});

const newPremaziSubcategory = reactive({
  materialKey: "",
  name: "",
  key: "",
});

const premaziSubcategories = computed(() => {
  if (!form.premaziCategory) return [];
  return productsStore.getPremaziSubcategories(form.premaziCategory);
});

onMounted(async () => {
  await productsStore.loadAdminProducts();
});

async function handleAddProduct() {
  successMessage.value = "";

  let productData = {};

  if (form.productType !== "premazi") {
    // Handle alati-like products
    productData = {
      type: form.productType,
      categoryIndex: parseInt(form.alatiCategory),
      product: {
        id: productsStore.generateId(),
        ...form.alati,
        kolicina_u_pakovanju: parseInt(form.alati.kolicina_u_pakovanju),
        transportno_pakovanje: parseInt(form.alati.transportno_pakovanje),
      },
    };
  } else if (form.productType === "premazi") {
    productData = {
      type: "premazi",
      material: form.premaziCategory,
      subcategory: form.premaziSubcategory,
      product: {
        id: productsStore.generateId(),
        naziv: form.premazi.naziv,
        tip: form.premazi.tip,
        boja: form.premazi.boja,
        temperatura: form.premazi.temperatura || undefined,
        svojstva: form.premazi.svojstva.split(",").map((s) => s.trim()),
        primenjuje_se: form.premazi.primenjuje_se
          .split(",")
          .map((s) => s.trim()),
        slika: form.premazi.slika,
      },
    };
  }

  const result = await productsStore.addProduct(productData);

  if (result.success) {
    successMessage.value = "Proizvod uspešno dodat!";
    resetForm();

    setTimeout(() => {
      successMessage.value = "";
    }, 3000);
  } else {
    alert("Greška pri dodavanju proizvoda: " + result.error);
  }
}

async function handleDeleteProduct(type, productId) {
  if (!confirm("Da li ste sigurni da želite da obrišete ovaj proizvod?")) {
    return;
  }

  const result = await productsStore.deleteProduct(type, productId);

  if (result.success) {
    alert("Proizvod je uspešno obrisan!");
  } else {
    alert("Greška pri brisanju proizvoda: " + result.error);
  }
}

function resetForm() {
  form.productType = "";
  form.alatiCategory = "";
  form.premaziCategory = "";
  form.premaziSubcategory = "";

  Object.keys(form.alati).forEach((key) => {
    form.alati[key] = "";
  });

  Object.keys(form.premazi).forEach((key) => {
    form.premazi[key] = "";
  });
}

async function handleAddMainCategory() {
  addingCategory.value = true;
  categoryMessage.value = null;

  const result = await productsStore.addMainCategory(
    newMainCategory.name,
    newMainCategory.key.toLowerCase().replace(/\s+/g, "_")
  );

  if (result.success) {
    categoryMessage.value = {
      type: "success",
      text: "Glavna kategorija uspešno dodata!",
    };
    newMainCategory.name = "";
    newMainCategory.key = "";
    setTimeout(() => {
      categoryMessage.value = null;
    }, 3000);
  } else {
    categoryMessage.value = {
      type: "error",
      text: result.error || "Greška pri dodavanju glavne kategorije",
    };
  }

  addingCategory.value = false;
}

async function handleAddSubcategory() {
  addingCategory.value = true;
  categoryMessage.value = null;

  const result = await productsStore.addAlatiCategory(
    newSubcategory.name,
    newSubcategory.mainCategoryKey
  );

  if (result.success) {
    categoryMessage.value = {
      type: "success",
      text: "Potkategorija uspešno dodata!",
    };
    newSubcategory.mainCategoryKey = "";
    newSubcategory.name = "";
    setTimeout(() => {
      categoryMessage.value = null;
    }, 3000);
  } else {
    categoryMessage.value = {
      type: "error",
      text: result.error || "Greška pri dodavanju potkategorije",
    };
  }

  addingCategory.value = false;
}

async function handleAddPremaziMaterial() {
  addingCategory.value = true;
  categoryMessage.value = null;

  const result = await productsStore.addPremaziMaterial(
    newPremaziMaterial.name,
    newPremaziMaterial.key.toLowerCase()
  );

  if (result.success) {
    categoryMessage.value = {
      type: "success",
      text: "Materijal uspešno dodat!",
    };
    newPremaziMaterial.name = "";
    newPremaziMaterial.key = "";
    setTimeout(() => {
      categoryMessage.value = null;
    }, 3000);
  } else {
    categoryMessage.value = {
      type: "error",
      text: result.error || "Greška pri dodavanju materijala",
    };
  }

  addingCategory.value = false;
}

async function handleAddPremaziSubcategory() {
  addingCategory.value = true;
  categoryMessage.value = null;

  const result = await productsStore.addPremaziSubcategory(
    newPremaziSubcategory.materialKey,
    newPremaziSubcategory.name,
    newPremaziSubcategory.key.toLowerCase()
  );

  if (result.success) {
    categoryMessage.value = {
      type: "success",
      text: "Potkategorija uspešno dodata!",
    };
    newPremaziSubcategory.materialKey = "";
    newPremaziSubcategory.name = "";
    newPremaziSubcategory.key = "";
    setTimeout(() => {
      categoryMessage.value = null;
    }, 3000);
  } else {
    categoryMessage.value = {
      type: "error",
      text: result.error || "Greška pri dodavanju potkategorije",
    };
  }

  addingCategory.value = false;
}

// Header shortcuts to the panels
function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

async function handleLogout() {
  await authStore.logout();
  router.push("/admin/login");
}

const mainCategories = computed(() => {
  return productsStore.mainCategories;
});

async function deleteMainCategory(category) {
  if (
    !confirm(
      `Da li ste sigurni da želite da obrišete glavnu kategoriju "${
        category.name || category
      }"?`
    )
  ) {
    return;
  }

  const categoryKey = category.key || category;
  const result = await productsStore.deleteMainCategory(categoryKey);

  if (result.success) {
    categoryMessage.value = {
      type: "success",
      text: "Glavna kategorija uspešno obrisana!",
    };
    // Reload products to refresh the list
    await productsStore.loadAdminProducts();
    setTimeout(() => {
      categoryMessage.value = null;
    }, 3000);
  } else {
    categoryMessage.value = {
      type: "error",
      text: result.error || "Greška pri brisanju glavne kategorije",
    };
  }
}

async function handleDeleteSubcategory(mainCategoryKey, categoryIndex) {
  const category = productsStore.products?.[mainCategoryKey]?.[categoryIndex];
  if (!category) {
    alert("Kategorija nije pronađena");
    return;
  }

  if (
    !confirm(
      `Da li ste sigurni da želite da obrišete kategoriju "${category.kategorija}"?`
    )
  ) {
    return;
  }

  const result = await productsStore.deleteSubcategory(
    mainCategoryKey,
    categoryIndex
  );

  if (result.success) {
    categoryMessage.value = {
      type: "success",
      text: "Kategorija uspešno obrisana!",
    };
    // Reload products to refresh the list
    await productsStore.loadAdminProducts();
    setTimeout(() => {
      categoryMessage.value = null;
    }, 3000);
  } else {
    categoryMessage.value = {
      type: "error",
      text: result.error || "Greška pri brisanju kategorije",
    };
  }
}
</script>

<style scoped>
.admin-bar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--graphite);
  border-bottom: 3px solid var(--red);
}
.admin-nav {
  display: flex;
  gap: 1.5rem;
  order: 3;
  width: 100%;
  overflow-x: auto;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.admin-nav a:hover {
  color: var(--yellow);
}
@media (min-width: 1024px) {
  .admin-nav {
    order: 0;
    width: auto;
  }
}
</style>
