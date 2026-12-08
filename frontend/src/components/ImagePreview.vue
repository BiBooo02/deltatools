<!--
  Click-to-enlarge preview for every <img data-zoom> on the site.
  Mounted once in App.vue; images only need the data-zoom attribute.
-->
<template>
  <dialog ref="dialog" class="preview" @click="close" @close="image = null">
    <button type="button" class="preview-close" aria-label="Zatvori">×</button>
    <figure v-if="image">
      <img :src="image.src" :alt="image.alt" />
      <figcaption v-if="image.alt">{{ image.alt }}</figcaption>
    </figure>
  </dialog>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const dialog = ref(null);
const image = ref(null);

function open(el) {
  image.value = { src: el.currentSrc || el.src, alt: el.dataset.zoom === "caption" ? el.alt : "" };
  dialog.value.showModal();
}

function close() {
  dialog.value.close();
}

function onClick(event) {
  const el = event.target.closest?.("img[data-zoom]");
  if (el) open(el);
}

function onKey(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (!event.target.matches?.("img[data-zoom]")) return;
  event.preventDefault();
  open(event.target);
}

onMounted(() => {
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onClick);
  document.removeEventListener("keydown", onKey);
});
</script>

<style>
img[data-zoom] {
  cursor: zoom-in;
}

html:has(.preview[open]) {
  overflow: hidden;
}

.preview {
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  max-width: none;
  max-height: none;
  padding: 3.5rem 1rem 1rem;
  border: 0;
  background: rgba(15, 19, 17, 0.94);
  color: var(--plaster-2);
  cursor: zoom-out;
}

.preview[open] {
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  max-height: 100%;
}

/* Small product pictures are scaled up, so the preview is always larger */
.preview img {
  width: min(92vw, 1100px);
  height: 80vh;
  object-fit: contain;
}

.preview figcaption {
  text-align: center;
}

.preview-close {
  position: absolute;
  top: 0.75rem;
  right: 1rem;
  width: 2.75rem;
  height: 2.75rem;
  font-size: 2rem;
  line-height: 1;
  background: var(--yellow);
  color: var(--graphite);
}
</style>
