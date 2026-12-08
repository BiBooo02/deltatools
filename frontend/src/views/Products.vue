<template>
  <div class="page">
    <div class="surface-dark">
      <div class="page-head container mx-auto px-6">
        <p class="eyebrow mb-4">Katalog</p>
        <h1 class="title-xl mb-4">
          {{ pageTitle }}
        </h1>
        <p class="text-lg max-w-xl opacity-80">
          {{ pageDescription }}
        </p>
      </div>
      <div class="hazard"></div>
    </div>

    <div class="container mx-auto px-6 py-12">

      <div v-if="loading" class="text-center py-12">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-4 border-red-600 mx-auto"
        ></div>
        <p class="mt-4">Učitavanje proizvoda...</p>
      </div>

      <div v-else-if="error" class="text-center text-red-600 p-8">
        <p class="text-xl font-bold mb-4">{{ error }}</p>
        <p class="text-sm text-gray-600 mb-4">
          Proverite da li je backend server pokrenut i da li API endpoint radi.
        </p>
        <p class="text-xs text-gray-500">
          Pokušajte otvoriti: <code>/api/products</code> u browseru da proverite
          da li API radi.
        </p>
      </div>

      <div v-else class="space-y-12">
        <div
          v-for="category in filteredCategories"
          :key="category.kategorija"
          class="kategorija"
        >
          <h2>
            {{ category.kategorija }}
          </h2>

          <div class="artikli">
            <div
              v-for="product in category.artikli"
              :key="product.id"
              class="proizvod"
            >
              <div
                class="proizvod-slika"
              >
                <img
                  :src="product.slika"
                  data-zoom="caption" tabindex="0"
                  :alt="product.naziv"
                  @error="handleImageError"
                />
              </div>

              <div class="proizvod-tijelo">
              <h3 class="proizvod-naziv">
                {{ product.naziv }}
              </h3>

              <div>
                <p class="spec">
                  <strong>Dimenzije:</strong>
                  {{ product.dimenzije }}
                </p>
                <p class="spec">
                  <strong>Šifra:</strong>
                  {{ product.sifra_artikla }}
                </p>
                <p class="spec">
                  <strong>Količina:</strong>
                  {{ product.kolicina_u_pakovanju }}
                  {{ product.jedinica_mere }}
                </p>
                <p class="spec">
                  <strong>Transportno pakovanje:</strong>
                  {{ product.transportno_pakovanje }}
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { useProductsStore } from "../stores/products";
import { useRoute } from "vue-router";
import { useSEO } from "../composables/useSEO";

const productsStore = useProductsStore();
const loading = ref(false);
const error = ref(null);
const route = useRoute();

const products = computed(() => productsStore.products);

// Određivanje koji tip proizvoda prikazujemo
const productType = computed(() => {
  return route.query.type || "alati";
});

// Naslov stranice
const pageTitle = computed(() => {
  if (productType.value === "alati") {
    return "Građevinski alati";
  }
  // Formatiranje naziva za dinamičke kategorije
  return (
    productType.value.charAt(0).toUpperCase() +
    productType.value.slice(1).replace(/_/g, " ")
  );
});

// Opis stranice
const pageDescription = computed(() => {
  if (productType.value === "alati") {
    return "Profesionalni alati za farbanje, dekorativne i građevinske radove";
  }
  return `Pregledajte naš asortiman proizvoda iz kategorije ${pageTitle.value.toLowerCase()}`;
});

// Odabrana kategorija (podkategorija)
const selectedCategory = computed(() => {
  const catIndex = route.query.category;
  if (!catIndex || !products.value?.[productType.value]) return null;
  return products.value[productType.value][catIndex];
});

// Filtrirane kategorije za prikaz
const filteredCategories = computed(() => {
  if (selectedCategory.value) {
    return [selectedCategory.value];
  }
  return products.value?.[productType.value] || [];
});

async function loadProducts() {
  loading.value = true;
  error.value = null;

  try {
    await productsStore.loadProducts();
    if (!productsStore.products) {
      error.value =
        "Proizvodi nisu učitani. Proverite da li API endpoint radi.";
    }
  } catch (err) {
    console.error("Error loading products:", err);
    error.value = `Greška pri učitavanju proizvoda: ${
      err.message || "Nepoznata greška"
    }`;
    if (err.response) {
      error.value += ` (Status: ${err.response.status})`;
    } else if (err.request) {
      error.value +=
        " - Server nije dostupan. Proverite da li je backend pokrenut.";
    }
  } finally {
    loading.value = false;
  }
}

function handleImageError(event) {
  event.target.src = "/img/placeholder.jpg";
}

onMounted(loadProducts);

// SEO Meta Tags
watch(
  [pageTitle, pageDescription],
  () => {
    useSEO({
      title: `${pageTitle.value} - Delta Tools | Profesionalni alati za farbanje i građevinske radove`,
      description: `${pageDescription.value}. Kvalitetni alati i premazi za profesionalce u Bosni i Hercegovini.`,
      keywords: `građevinski alati, ${pageTitle.value.toLowerCase()}, alati za farbanje, profesionalni alati, Banja Luka, Bosna i Hercegovina, Delta Tools`,
      url: `/products${route.query.type ? `?type=${route.query.type}` : ""}${
        route.query.category ? `&category=${route.query.category}` : ""
      }`,
      image: "/img/LOGO_DETA_TOOLS-removebg-preview.png",
    });
  },
  { immediate: true }
);
</script>

