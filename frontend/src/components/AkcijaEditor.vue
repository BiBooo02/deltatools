<template>
  <div class="bg-gray-800 rounded-xl p-6 mb-8">
    <h2 class="text-xl font-bold mb-4 text-white">AKCIJA (stranica akcije)</h2>

    <div class="grid lg:grid-cols-2 gap-6">
      <!-- Editor -->
      <form @submit.prevent="save" class="space-y-4">
        <input
          v-model="form.naslov"
          type="text"
          maxlength="200"
          placeholder="Naslov akcije"
          class="w-full px-4 py-2 rounded-lg bg-gray-100 text-gray-900"
        />
        <textarea
          v-model="form.tekst"
          rows="6"
          maxlength="5000"
          placeholder="Tekst akcije (opis, cijene, trajanje...)"
          class="w-full px-4 py-2 rounded-lg bg-gray-100 text-gray-900"
        ></textarea>

        <div>
          <label class="block text-sm text-gray-300 mb-2">
            Slike (max 10). Automatski se smanjuju radi uštede memorije.
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            @change="onFiles"
            class="text-gray-200"
          />
          <div v-if="form.slike.length" class="grid grid-cols-3 gap-2 mt-3">
            <div v-for="(src, i) in form.slike" :key="i" class="relative">
              <img :src="src" class="w-full h-24 object-cover rounded" />
              <button
                type="button"
                @click="form.slike.splice(i, 1)"
                class="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 text-sm"
              >
                ×
              </button>
            </div>
          </div>
        </div>

        <label class="flex items-center gap-2 text-gray-200">
          <input type="checkbox" v-model="form.aktivna" />
          Akcija je aktivna (prikazuje se na sajtu)
        </label>

        <div class="flex gap-3">
          <button
            type="submit"
            :disabled="saving || !loaded"
            class="px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 disabled:opacity-50"
          >
            {{ saving ? "Čuvanje..." : "Sačuvaj akciju" }}
          </button>
          <button
            type="button"
            @click="remove"
            class="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Obriši akciju
          </button>
        </div>
        <p
          v-if="message"
          class="text-sm"
          :class="message.type === 'success' ? 'text-green-400' : 'text-red-400'"
        >
          {{ message.text }}
        </p>
      </form>

      <!-- Live preview -->
      <div>
        <h3 class="text-lg font-semibold text-yellow-400 mb-2">Pregled</h3>
        <div class="bg-white rounded-lg p-4 text-gray-800 overflow-auto" style="max-height: 600px">
          <AkcijaContent
            :naslov="form.naslov"
            :tekst="form.tekst"
            :slike="form.slike"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import api from "../services/api";
import AkcijaContent from "./AkcijaContent.vue";

const form = reactive({ naslov: "", tekst: "", slike: [], aktivna: true });
const saving = ref(false);
const loaded = ref(false);
const message = ref(null);

// Resize + compress to keep database size small
function compressImage(file, maxSize = 1200, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function onFiles(e) {
  const files = Array.from(e.target.files || []);
  for (const file of files) {
    if (form.slike.length >= 10) break;
    try {
      form.slike.push(await compressImage(file));
    } catch {
      message.value = { type: "error", text: `Slika ${file.name} nije učitana` };
    }
  }
  e.target.value = "";
}

async function load() {
  try {
    const { data } = await api.get("/admin/akcija");
    Object.assign(form, {
      naslov: data.naslov || "",
      tekst: data.tekst || "",
      slike: data.slike || [],
      aktivna: data.aktivna !== false,
    });
    loaded.value = true;
  } catch (e) {
    console.error(e);
    // Saving stays disabled, so an empty form can't overwrite the stored akcija
    message.value = {
      type: "error",
      text: "Akcija nije učitana. Osvježite stranicu.",
    };
  }
}

async function save() {
  saving.value = true;
  message.value = null;
  try {
    // Server replaces the whole document: old images are deleted from the DB.
    await api.put("/akcija", { ...form, slike: [...form.slike] });
    message.value = { type: "success", text: "Akcija je sačuvana." };
  } catch (e) {
    message.value = {
      type: "error",
      text: e.response?.data?.error || "Greška pri čuvanju",
    };
  } finally {
    saving.value = false;
  }
}

async function remove() {
  if (!confirm("Obrisati akciju i sve slike?")) return;
  try {
    await api.delete("/akcija");
    Object.assign(form, { naslov: "", tekst: "", slike: [], aktivna: true });
    message.value = { type: "success", text: "Akcija je obrisana." };
  } catch {
    message.value = { type: "error", text: "Greška pri brisanju" };
  }
}

onMounted(load);
</script>
