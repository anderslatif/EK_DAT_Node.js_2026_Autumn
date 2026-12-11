<script>
    import { BASE_URL } from "../../stores/generalStore.js";
    import { nickname } from "../../stores/nicknameStore.js";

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

        nickname.set(result.data);

        localStorage.setItem('nickname', result.data);
    }
</script>


<input bind:value={nicknameInputValue} placeholder="Enter Your Nickname...">
<button onclick={submitNickname}>Submit Nickname</button>