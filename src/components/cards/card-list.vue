<script setup lang="ts">
import { computed } from 'vue';
import Draggable from 'vuedraggable';
import TaskCard from './task-card.vue';
import { useBoardStore } from '@/stores/board';
import type { ColumnId, Task } from '@/types/task';

const props = defineProps<{ columnId: ColumnId; title: string }>();
const board = useBoardStore();
const tasks = computed(() => board.tasks[props.columnId]);

// Search hides cards without removing them, so drag positions stay correct
const matchesSearch = (task: Task) => task.text.toLowerCase().includes(board.searchText.trim().toLowerCase());
</script>

<template>
  <section class="card w-[355px] max-[1145px]:w-[318px] max-w-full min-h-[100px] bg-inherit rounded-lg shadow-lg relative overflow-hidden px-1">
    <header class="relative flex justify-between px-5 pt-3">
      <h2 class="font-bold text-lg text-black">{{ title }}</h2>
      <span class="text-lg font-bold bg-slate-50 rounded-full px-2">{{ tasks.length }}</span>
    </header>
    <div class="relative">
      <!-- The minimum height lets you drop a card into an empty column -->
      <Draggable :list="tasks" item-key="id" tag="ul" group="tasks" class="min-h-[3rem]">
        <template #item="{ element }">
          <li v-show="matchesSearch(element)">
            <TaskCard :task="element" @remove="board.removeTask(columnId, element.id)" />
          </li>
        </template>
        <template #footer>
          <li v-if="!tasks.length" class="py-3 text-center text-black">No tasks yet</li>
        </template>
      </Draggable>
      <div class="flex justify-end bg-white/75 rounded shadow-2xl my-3 py-3 px-3">
        <button type="button" :aria-label="`Add a task to ${title}`" @click="board.openDialog(columnId)">
          <i class="fa-solid fa-square-plus text-2xl text-green-600" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </section>
</template>
