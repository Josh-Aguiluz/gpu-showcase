<script setup>
import { ref, onMounted } from 'vue';

// Import the ShadCN/Vue 
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const gpus = ref([]);
const isLoading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3001/api/gpus');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    gpus.value = data;
  } catch (err) {
    console.error('Failed to fetch GPUs:', err);
    error.value = 'Failed to load GPU data. Is the backend server running on port 3001?';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <main class="bg-gradient-to-br from-gray-950 to-black text-gray-50 min-h-screen flex flex-col items-center p-8 font-sans">
    
    <div class="w-full max-w-4xl">
      <div class="text-center mb-12">
        <h1 class="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-green-500">GPU Showcase</h1>
        <p class="text-gray-400 mt-2">A curated list of modern graphics cards: NVIDIA vs AMD</p>
      </div>

      <div v-if="isLoading" class="text-center text-lg text-gray-300">
        <p>Loading GPUs from the server...</p>
      </div>

      <div v-else-if="error" class="text-center text-red-400 bg-red-900/30 p-4 rounded-lg border border-red-700">
        <p>{{ error }}</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card 
          v-for="gpu in gpus" 
          :key="gpu.id" 
          :class="[
            'border-gray-800 bg-gray-800/60 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl',
            gpu.brand === 'NVIDIA' ? 'hover:border-green-500' : 'hover:border-red-500'
          ]"
        >
          <CardHeader>
            <div class="flex justify-between items-start mb-2">
              <CardTitle class="text-2xl font-semibold text-gray-100">{{ gpu.name }}</CardTitle>
              <Badge 
                :class="[
                  'px-3 py-1 rounded-full text-sm font-medium',
                  gpu.brand === 'NVIDIA' ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-red-600 text-white hover:bg-red-700'
                ]"
              >
                {{ gpu.brand }}
              </Badge>
            </div>
            <CardDescription class="text-gray-300 leading-relaxed">{{ gpu.description }}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
    
  </main>
</template>

<style>
</style>