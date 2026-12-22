<script setup lang="ts">
import type { Task } from '@/types/task';

defineProps<{ task: Task }>();
defineEmits<{ remove: [] }>();
</script>

<template>
  <div class="w-full min-h-[35px] bg-white rounded shadow-2xl my-3 py-4 px-3 hover:cursor-move">
    <div class="flex justify-between gap-2">
      <p class="break-words min-w-0">{{ task.text }}</p>
      <button type="button" class="self-start" :aria-label="`Delete task: ${task.text}`" @click="$emit('remove')">
        <i class="fa-solid fa-trash text-red-600" aria-hidden="true"></i>
      </button>
    </div>
    <img v-if="task.image" :src="task.image" alt="Task attachment" class="mt-5 max-w-full" />
  </div>
</template>
