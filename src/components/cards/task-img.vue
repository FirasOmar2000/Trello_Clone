<script setup lang="ts">
import FileUpload, { type FileUploadSelectEvent } from 'primevue/fileupload';

defineProps<{ image: string }>();
const emit = defineEmits<{ select: [image: string]; error: [] }>();

// Read the picture as a data URL so the card owns its own copy
function readImage(event: FileUploadSelectEvent) {
  const file = event.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => emit('select', String(reader.result));
  reader.onerror = () => emit('error');
  reader.readAsDataURL(file);
}
</script>

<template>
  <div class="mt-6 flex flex-col items-center">
    <FileUpload mode="basic" accept="image/*" :max-file-size="1000000" choose-label="Add image (max 1 MB)" @select="readImage" />
    <img v-if="image" :src="image" alt="Selected image preview" class="mt-6 max-w-full" />
  </div>
</template>
