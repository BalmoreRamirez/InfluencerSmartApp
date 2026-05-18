<template>
  <div class="min-h-screen" style="background: radial-gradient(circle at top, rgba(95,177,128,0.2), transparent 55%), radial-gradient(circle at 85% 20%, rgba(134,181,246,0.15), transparent 50%), #f6f2ff;">

    <!-- Top navbar -->
    <header class="sticky top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur-md">
      <div class="mx-auto flex h-14 max-w-6xl items-center gap-6 px-6">

        <!-- Logo -->
        <RouterLink to="/influencer" class="flex items-center gap-2.5 flex-shrink-0">
          <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-success text-white text-xs font-extrabold tracking-tight select-none">
            IS
          </span>
          <span class="hidden text-sm font-bold text-brand-ink sm:block">InfluencerSmart</span>
        </RouterLink>

        <!-- Divider -->
        <div class="h-5 w-px bg-slate-200 flex-shrink-0" />

        <!-- Nav tabs -->
        <nav class="flex flex-1 items-center gap-1 overflow-x-auto scrollbar-none">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-all duration-150"
            :class="isActive(link.to)
              ? 'bg-brand-ink text-white shadow-sm'
              : 'text-slate-500 hover:bg-slate-100 hover:text-brand-ink'"
          >
            <svg class="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" :d="link.iconPath" />
            </svg>
            {{ link.label }}
          </RouterLink>
        </nav>

        <!-- User profile -->
        <div class="relative flex-shrink-0" ref="profileRef">
          <button
            @click="profileOpen = !profileOpen"
            class="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-brand-ink shadow-sm transition hover:border-slate-300 hover:shadow"
          >
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-brand-success/15 text-brand-success text-xs font-bold">
              {{ userInitial }}
            </span>
            <span class="hidden sm:block max-w-[120px] truncate">{{ userName }}</span>
            <svg
              class="h-3.5 w-3.5 text-slate-400 transition-transform duration-150"
              :class="profileOpen ? 'rotate-180' : ''"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- Dropdown -->
          <Transition
            enter-active-class="transition duration-100 ease-out"
            enter-from-class="opacity-0 scale-95 -translate-y-1"
            enter-to-class="opacity-100 scale-100 translate-y-0"
            leave-active-class="transition duration-75 ease-in"
            leave-from-class="opacity-100 scale-100 translate-y-0"
            leave-to-class="opacity-0 scale-95 -translate-y-1"
          >
            <div
              v-if="profileOpen"
              class="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg"
            >
              <div class="px-3 py-2 mb-1 border-b border-slate-100">
                <p class="text-xs font-semibold text-brand-ink truncate">{{ userName }}</p>
                <p class="text-xs text-slate-400 mt-0.5">Influencer</p>
              </div>
              <RouterLink
                to="/influencer/profile"
                @click="profileOpen = false"
                class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-brand-ink"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Mi perfil
              </RouterLink>
              <button
                @click="handleLogout"
                class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-brand-accent transition hover:bg-brand-accent/5"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Cerrar sesión
              </button>
            </div>
          </Transition>
        </div>

      </div>
    </header>

    <!-- Page content -->
    <main>
      <slot />
    </main>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { RouterLink, useRouter, useRoute } from 'vue-router';
import useAuth from '../modules/shared/composables/useAuth';

const auth = useAuth();
const router = useRouter();
const route  = useRoute();

const profileOpen = ref(false);
const profileRef  = ref<HTMLElement | null>(null);

const user     = auth.getUser();
const userName = computed(() => user?.name || user?.email || 'Influencer');
const userInitial = computed(() => (userName.value[0] || 'I').toUpperCase());

const isActive = (to: string) => {
  if (to === '/influencer') return route.path === '/influencer';
  return route.path.startsWith(to);
};

const handleLogout = () => {
  auth.clearSession();
  profileOpen.value = false;
  router.push('/');
};

const handleClickOutside = (e: MouseEvent) => {
  if (profileRef.value && !profileRef.value.contains(e.target as Node)) {
    profileOpen.value = false;
  }
};

onMounted(() => document.addEventListener('mousedown', handleClickOutside));
onUnmounted(() => document.removeEventListener('mousedown', handleClickOutside));

const navLinks = [
  {
    to: '/influencer',
    label: 'Dashboard',
    iconPath: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  },
  {
    to: '/influencer/proposals',
    label: 'Propuestas',
    iconPath: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    to: '/influencer/offers',
    label: 'Ofertas',
    iconPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
  },
  {
    to: '/influencer/profile',
    label: 'Perfil',
    iconPath: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  },
];
</script>

<style scoped>
.scrollbar-none {
  scrollbar-width: none;
}
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
</style>
