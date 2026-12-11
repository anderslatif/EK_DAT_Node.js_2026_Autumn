<script>
  // import { onMount } from "svelte";

  import Colors from "./components/Colors/Colors.svelte";
  import Register from "./components/Register/Register.svelte";

  import { nickname } from "./stores/nicknameStore.js";

  // onMount(() => {
  //   const localStorageNickname = localStorage.getItem('nickname');
  //   if (localStorageNickname) {
  //     nickname.set(localStorageNickname);
  //     And add to the store
  //   }
  // });

</script>

{#if !$nickname}
  <Register />
{:else}
  <Colors />
{/if}
