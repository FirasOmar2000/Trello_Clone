<script setup lang="ts">
import type { columns } from '@/data/columns';
import type { ColumnId } from '@/types/task';

defineProps<{ column: (typeof columns)[number]; modelValue: ColumnId }>();
defineEmits<{ 'update:modelValue': [value: ColumnId] }>();
</script>

<template>
  <!-- A real radio button, so it also works with the keyboard -->
  <label
    class="block shadow-lg rounded-lg px-5 py-4 mt-3 cursor-pointer transition-all focus-within:ring-2 focus-within:ring-indigo-700"
    :class="modelValue === column.id ? [column.activeClass, 'text-white scale-105'] : 'text-slate-700'"
  >
    <input type="radio" name="column" class="sr-only" :value="column.id" :checked="modelValue === column.id" @change="$emit('update:modelValue', column.id)" />
    <span class="block text-lg font-bold">{{ column.title }}</span>
    <span class="block font-semibold">{{ column.description }}</span>
  </label>
</template>
