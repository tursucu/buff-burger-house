<template>
    <div class="flex items-center justify-center flex-col mt-10">
        <h1>Buff birşeyler ters gitti yine!</h1>
        <h1>Yoksa aradığın hamburgeri bulamadın mı? <NuxtLink to="/menu/hosnudiye">Tıkla Buffla!</NuxtLink>
        </h1>
    </div>
</template>
  
<script>
export default {
    props: ['error'],
    layout: 'error' // you can set a custom layout for the error page
}
</script>