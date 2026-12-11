<script>
    import { onMount } from "svelte";

    import { BASE_URL } from "../../stores/generalStore.js";

    import io from "socket.io-client";

    let socket;

    onMount(() => {
        socket = io($BASE_URL, {
            withCredentials: true
        });

        socket.on("server-sent-color", (data) => {
            // Do NOT do this normally, use stores and set it on <svelte:body /> preferably in App.svelte
            document.body.style.backgroundColor = data.data;

            console.log(data);

        });
    });

    let colorInputValue = "#FF0000";

    function submitColor() {
        socket.emit("client-sent-color", { data: colorInputValue });
    }
</script>

<h1>Colors</h1>

<input type="color" bind:value={colorInputValue}>
<button onclick={submitColor}>Submit Color</button>