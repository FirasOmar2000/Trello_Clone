<script setup lang="ts">
import InputText from 'primevue/inputtext';
import { useBoardStore } from '@/stores/board';

const board = useBoardStore();
</script>

<template>
  <div class="flex justify-center mb-16">
    <span class="p-input-icon-left">
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <InputText v-model="board.searchText" type="search" placeholder="Search" aria-label="Search tasks" class="w-96 shadow-lg max-[480px]:w-64" />
    </span>
  </div>
</template>
