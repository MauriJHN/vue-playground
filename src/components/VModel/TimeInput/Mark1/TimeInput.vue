<template>
  <div class="time-input">
    <label>Work time: {{ workTime }}min</label>
    <input class="form-control mb-2" type="number" v-model.number="workTime"
      @input="emit('update:time', workTime, restTime)" min="0" max="100" placeholder="Hours" />
    <label>Rest time: {{ restTime }}min</label>
    <input class="form-control" type="number" v-model.number="restTime" @input="emit('update:time', workTime, restTime)"
      min="0" max="59" placeholder="Minutes" />
  </div>
</template>

<script setup lang="ts">
import { defineEmits, defineModel } from 'vue';

const workTime = defineModel("workTime", { type: Number, default: 0 })
const restTime = defineModel("restTime", { type: Number, default: 0 })

const emit = defineEmits(['update:time']);
</script>
