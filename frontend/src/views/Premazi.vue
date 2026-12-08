<template>
  <div class="page">
    <div class="surface-dark">
      <div class="page-head container mx-auto px-6">
        <p class="eyebrow mb-4">Katalog</p>
        <h1 class="title-xl mb-4">
          Premazi
        </h1>
        <p class="text-lg max-w-xl opacity-80">
          Premium premazi za metal i drvo sa izuzetnom trajnošću
        </p>
      </div>
      <div class="hazard"></div>
    </div>

    <div class="container mx-auto px-6 py-12">

      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-4 border-red-600 mx-auto"></div>
        <p class="mt-4">Učitavanje proizvoda...</p>
      </div>

      <div v-else-if="error" class="text-center text-red-600">
        {{ error }}
      </div>

      <div v-else class="space-y-12">
        <template v-for="(material, materialKey) in filteredMaterials" :key="materialKey">
          <div class="kategorija">
            <h2>
              Premazi za {{ materialKey.charAt(0).toUpperCase() + materialKey.slice(1) }}
            </h2>
            <p class="mb-8 max-w-2xl">{{ material.opis }}</p>

            <template v-if="filteredSubcategories(materialKey)">
              <div
                v-for="(category, categoryKey) in filteredSubcategories(materialKey)"
                :key="categoryKey"
                class="mb-8"
              >
                <h3 class="text-3xl font-extrabold uppercase mb-3">
                  {{ category.naziv }}
                </h3>
                <p class="mb-6 max-w-2xl">{{ category.opis }}</p>
                <div class="artikli">
                  <div
                    v-for="product in category.proizvodi"
                    :key="product.id"
                    class="proizvod"
                  >
                    <div class="proizvod-slika">
                      <img
                        :src="product.slika"
                        data-zoom="caption" tabindex="0"
                        :alt="product.naziv"
                        @error="handleImageError"
                      />
                    </div>
                    <div class="proizvod-tijelo">
                    <h4 class="proizvod-naziv">
                      {{ product.naziv }}
                    </h4>
                    <div>
                      <p class="spec"><strong>Tip:</strong> {{ product.tip }}</p>
                      <p class="spec"><strong>Boja:</strong> {{ product.boja }}</p>
                      <p v-if="product.temperatura" class="spec">
                        <strong>Temperatura:</strong> {{ product.temperatura }}
                      </p>
                      <div v-if="product.svojstva && product.svojstva.length">
                        <p class="spec"><strong>Svojstva:</strong></p>
                        <ul class="list-disc list-inside ml-2">
                          <li v-for="svojstvo in product.svojstva" :key="svojstvo">
                            {{ svojstvo }}
                          </li>
                        </ul>
                      </div>
                      <div v-if="product.primenjuje_se && product.primenjuje_se.length">
                        <p class="spec"><strong>Primenjuje se:</strong></p>
                        <ul class="list-disc list-inside ml-2">
                          <li v-for="primenjuje in product.primenjuje_se" :key="primenjuje">
                            {{ primenjuje }}
                          </li>
                        </ul>
                      </div>
                    </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            <template v-else>
              <div
                v-for="(category, categoryKey) in material.kategorije"
                :key="categoryKey"
                class="mb-8"
              >
                <h3 class="text-3xl font-extrabold uppercase mb-3">
                  {{ category.naziv }}
                </h3>
                <p class="mb-6 max-w-2xl">{{ category.opis }}</p>
                <div class="artikli">
                  <div
                    v-for="product in category.proizvodi"
                    :key="product.id"
                    class="proizvod"
                  >
                    <div class="proizvod-slika">
                      <img
                        :src="product.slika"
                        data-zoom="caption" tabindex="0"
                        :alt="product.naziv"
                        @error="handleImageError"
                      />
                    </div>
                    <div class="proizvod-tijelo">
                    <h4 class="proizvod-naziv">
                      {{ product.naziv }}
                    </h4>
                    <div>
                      <p class="spec"><strong>Tip:</strong> {{ product.tip }}</p>
                      <p class="spec"><strong>Boja:</strong> {{ product.boja }}</p>
                      <p v-if="product.temperatura" class="spec">
                        <strong>Temperatura:</strong> {{ product.temperatura }}
                      </p>
                      <div v-if="product.svojstva && product.svojstva.length">
                        <p class="spec"><strong>Svojstva:</strong></p>
                        <ul class="list-disc list-inside ml-2">
                          <li v-for="svojstvo in product.svojstva" :key="svojstvo">
                            {{ svojstvo }}
                          </li>
                        </ul>
                      </div>
                      <div v-if="product.primenjuje_se && product.primenjuje_se.length">
                        <p class="spec"><strong>Primenjuje se:</strong></p>
                        <ul class="list-disc list-inside ml-2">
                          <li v-for="primenjuje in product.primenjuje_se" :key="primenjuje">
                            {{ primenjuje }}
                          </li>
                        </ul>
                      </div>
                    </div>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </template>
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

const selectedMaterial = computed(() => route.query.material);
const selectedSubcategory = computed(() => route.query.subcategory);

const filteredMaterials = computed(() => {
  if (!selectedMaterial.value || !products.value?.premazi)
    return products.value?.premazi || {};
  return {
    [selectedMaterial.value]: products.value.premazi[selectedMaterial.value],
  };
});

const filteredSubcategories = (material) => {
  if (!selectedSubcategory.value) return null;
  const mat = products.value?.premazi?.[material];
  if (!mat) return null;
  return {
    [selectedSubcategory.value]: mat.kategorije[selectedSubcategory.value],
  };
};

async function loadProducts() {
  loading.value = true;
  error.value = null;

  try {
    await productsStore.loadProducts();
  } catch (err) {
    error.value = "Greška pri učitavanju proizvoda";
  } finally {
    loading.value = false;
  }
}

function handleImageError(event) {
  event.target.src = "/img/placeholder.jpg";
}

onMounted(loadProducts);

// SEO Meta Tags
watch([selectedMaterial, selectedSubcategory], () => {
  const materialName = selectedMaterial.value ? 
    ` za ${selectedMaterial.value.charAt(0).toUpperCase() + selectedMaterial.value.slice(1)}` : '';
  const subcategoryName = selectedSubcategory.value ? 
    ` - ${selectedSubcategory.value.charAt(0).toUpperCase() + selectedSubcategory.value.slice(1)}` : '';
  
  useSEO({
    title: `Premazi${materialName}${subcategoryName} - Delta Tools | Premium premazi za metal i drvo`,
    description: `Premium premazi za metal i drvo sa izuzetnom trajnošću. Profesionalni premazi za zaštitu i dekoraciju u Bosni i Hercegovini.`,
    keywords: `premazi za metal, premazi za drvo, zaštitni premazi, dekorativni premazi, profesionalni premazi, Banja Luka, Bosna i Hercegovina, Delta Tools${materialName ? `, premazi${materialName}` : ''}`,
    url: `/premazi${selectedMaterial.value ? `?material=${selectedMaterial.value}` : ''}${selectedSubcategory.value ? `&subcategory=${selectedSubcategory.value}` : ''}`,
    image: '/img/LOGO_DETA_TOOLS-removebg-preview.png'
  });
}, { immediate: true });
</script>

