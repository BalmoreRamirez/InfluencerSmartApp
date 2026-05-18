<template>
  <DefaultLayout>
    <div class="flex min-h-screen w-full items-center justify-center px-6 py-10">
      <div class="w-full max-w-2xl rounded-3xl border border-brand-mist bg-white p-10 shadow-lg">
        <div class="space-y-3">
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Recuperar contraseña</p>
          <h1 class="text-3xl font-semibold text-brand-ink">¿Olvidaste tu contraseña?</h1>
          <p class="text-sm text-slate-600">Ingresa tu correo y te enviaremos instrucciones para restablecerla.</p>
        </div>

        <form class="mt-8 grid gap-4" @submit.prevent="handleSend">
          <FloatLabel>
            <InputText id="forgot-email" v-model="email" type="email" placeholder=" " />
            <label for="forgot-email">Correo</label>
          </FloatLabel>

          <Button label="Enviar instrucciones" type="submit" />
        </form>

        <div v-if="sent" class="mt-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          Si existe una cuenta asociada al correo, recibirás un email con instrucciones.
        </div>

        <div class="mt-6 text-sm text-slate-500">
          ¿Recordaste tu contraseña?
          <RouterLink class="font-semibold text-brand-primary" to="/login">Iniciar sesión</RouterLink>
        </div>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import Button from "primevue/button";
import FloatLabel from "primevue/floatlabel";
import InputText from "primevue/inputtext";
import DefaultLayout from "../../../layouts/DefaultLayout.vue";

const email = ref("");
const sent = ref(false);

const handleSend = () => {
  // Simulación: marcar como enviado
  sent.value = true;
};
</script>
