<script setup lang="ts">
import { ref } from 'vue';
import Dialog from 'primevue/dialog';
import InputText from 'primevue/inputtext';
import Button from 'primevue/button';
import TaskCategory from './task-category.vue';
import TaskImg from './task-img.vue';
import { columns } from '@/data/columns';
import { useBoardStore } from '@/stores/board';

const board = useBoardStore();
const text = ref('');
const image = ref('');
const errorMessage = ref('');

// Clear the form every time the dialog closes
function resetForm() {
  text.value = '';
  image.value = '';
  errorMessage.value = '';
}

function submitTask() {
  if (!text.value.trim()) {
    errorMessage.value = 'Please write the task first.';
    return;
  }
  board.addTask(board.dialogColumn, text.value.trim(), image.value || undefined);
  board.isDialogOpen = false;
}
</script>

<template>
  <Dialog v-model:visible="board.isDialogOpen" modal header="Add A Task" class="w-[90%] md:w-1/2 lg:w-2/5" @hide="resetForm">
    <form @submit.prevent="submitTask">
      <label for="task-text" class="block mb-1 font-bold">Task</label>
      <InputText id="task-text" v-model="text" class="w-full" autofocus />
      <p v-if="errorMessage" role="alert" class="mt-2 text-red-700">{{ errorMessage }}</p>

      <fieldset class="mt-6">
        <legend class="font-bold">Column</legend>
        <TaskCategory v-for="column in columns" :key="column.id" v-model="board.dialogColumn" :column="column" />
      </fieldset>

      <TaskImg :image="image" @select="image = $event" @error="errorMessage = 'Could not read this image.'" />

      <div class="mt-5 flex justify-center">
        <Button type="submit" label="Submit" class="bg-indigo-700 border-0" />
      </div>
    </form>
  </Dialog>
</template>
