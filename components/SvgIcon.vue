<script>
export default {
  props: {
    todo: Object
  }
}
</script>

<template>
  <svg :class="todo.size">
    <use :xlink:href="todo.name" />
  </svg>
</template>