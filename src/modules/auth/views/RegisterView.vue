<template>
  <DefaultLayout>
    <div class="flex min-h-screen w-full items-center justify-center px-6 py-10">
      <div class="w-full max-w-2xl rounded-3xl border border-brand-mist bg-white p-10 shadow-lg">
        <div class="space-y-3">
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-primary">Registro</p>
          <h1 class="text-3xl font-semibold text-brand-ink">Crear cuenta</h1>
          <p class="text-sm text-slate-600">Crea tu cuenta para empezar a usar la plataforma.</p>
        </div>

        <form class="mt-8 grid gap-4" @submit.prevent="handleRegister">
          <FloatLabel>
            <InputText id="reg-name" v-model="fullName" placeholder=" " />
            <label for="reg-name">Nombre completo</label>
          </FloatLabel>

          <FloatLabel>
            <InputText id="reg-email" v-model="email" type="email" placeholder=" " />
            <label for="reg-email">Correo</label>
          </FloatLabel>

          <FloatLabel>
            <Password id="reg-password" v-model="password" placeholder=" " :feedback="false" toggleMask />
            <label for="reg-password">Contraseña</label>
          </FloatLabel>

          <div class="flex items-center gap-4">
            <label class="text-sm font-semibold">Soy</label>
            <div class="flex gap-3">
              <Button :class="{'p-button-outlined': role !== 'company'}" label="Empresa" type="button" @click="role = 'company'" />
              <Button :class="{'p-button-outlined': role !== 'influencer'}" label="Influencer" type="button" @click="role = 'influencer'" />
            </div>
          </div>

          <div class="flex gap-3">
            <Button label="Crear cuenta" type="submit" />
            <RouterLink class="p-button p-button-text" to="/login">Ya tengo cuenta</RouterLink>
          </div>
        </form>
      </div>
    </div>
  </DefaultLayout>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter, RouterLink } from "vue-router";
import Button from "primevue/button";
import FloatLabel from "primevue/floatlabel";
import InputText from "primevue/inputtext";
import Password from "primevue/password";
import DefaultLayout from "../../../layouts/DefaultLayout.vue";

const router = useRouter();
const fullName = ref("");
const email = ref("");
const password = ref("");
const role = ref("company");
import useApi from "../../shared/composables/useApi";
import useAuth from "../../shared/composables/useAuth";
const api = useApi();
const auth = useAuth();

const handleRegister = async () => {
  const res = await api.register({ email: email.value, fullName: fullName.value, role: role.value });
  if (res && res.success) {
    const user = res.user;
    auth.setSession(user, role.value);

    if (role.value === "company") {
      localStorage.setItem("profile.company.complete", "false");
      router.push("/onboarding/company");
      return;
    }

    localStorage.setItem("profile.influencer.complete", "false");
    router.push("/onboarding/influencer");
    return;
  }

  // fallback behaviour
  if (role.value === "company") {
    auth.setSession(null, 'company');
    router.push("/onboarding/company");
    return;
  }
  auth.setSession(null, 'influencer');
  router.push("/onboarding/influencer");
};
</script>
