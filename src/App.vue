<script setup lang="ts">
import { defineAsyncComponent } from 'vue';
import NavIndex from './components/navbar/nav-index.vue';
import SearchInput from './components/search/search-input.vue';
import CardList from './components/cards/card-list.vue';
import { columns } from './data/columns';

// Load the dialog separately to keep the first load small
const NewTask = defineAsyncComponent(() => import('./components/cards/new-task.vue'));
</script>

<template>
  <div class="min-h-screen bg-gradient-to-bl from-violet-500 to-fuchsia-500 p-7">
    <NavIndex />
    <main>
      <SearchInput />
      <div class="flex flex-col items-center gap-6 min-[1025px]:flex-row min-[1025px]:items-start justify-around">
        <CardList v-for="column in columns" :key="column.id" :column-id="column.id" :title="column.title" />
      </div>
    </main>
    <NewTask />
  </div>
</template>
