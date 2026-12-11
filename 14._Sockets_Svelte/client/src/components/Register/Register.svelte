<script>
    import { BASE_URL } from "../../stores/generalStore.js";

    let nicknameInputValue;

    async function submitNickname() {
        const response = await fetch($BASE_URL + "/api/nicknames", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nickname: nicknameInputValue })
        });
        const result = await response.json();

        console.log(result);
    }
</script>


<input bind:value={nicknameInputValue} placeholder="Enter Your Nickname...">
<button onclick={submitNickname}>Submit Nickname</button>