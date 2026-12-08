const tiktokForm = document.getElementById("tiktokForm");
const downloadBtn= document.getElementById("downloadBtn")

tiktokForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    downloadBtn.disabled = true; //prevents another click while the request is being processed.
    downloadBtn.textContent = "Processing..."; //changes the visible button label.

    const linkInput = document.getElementById("user-input");
    const rawInput = linkInput.value;
    const tiktokUrl = rawInput.split("?")[0];

    try {
        const apiUrl = "https://www.tikwm.com/api/?url=" + encodeURIComponent(tiktokUrl) + "&hd=1";
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`Request failed: HTTP ${response.status}`); //catches HTTP failures before trying to parse the response
        }

        let result; // creates a variable that can be declared later

        try {
            result = await response.json();
        } catch {
            throw new Error("The server returned an invalid response. Please try again.");
        }
        // 1. Check TikWM's API status
        if (result.code !== 0) {
            if (result.msg && result.msg.includes("URl parsing")) {
            throw new Error(result.msg || "That link couldn't be passed. Try copying it fresh from TIkTok and paste it again.");
            }
            throw new Error(result.msg || "We couldn't fetch that video.");
        }
        
        // 2. Check whether video data exists
        if (!result.data || typeof result.data !== "object") {
            throw new Error("The server returned incomplete video data. Please try again.");
        }

        // 3. Build the videoData object
                const videoData = {
                    title: result.data.title || "TikTok video",
                    cover: result.data.cover || "",
                    hdplay: result.data.hdplay || "",
                    play: result.data.play || "",
                    music: result.data.music || ""
                };

                if (!videoData.hdplay && !videoData.play && !videoData.music) {
                    throw new Error("No downloadable video or audio formats were found for this link.");
                }

                localStorage.setItem("tiktokVideoData", JSON.stringify(videoData));
                localStorage.removeItem("tiktokError");
                window.location.href = "download.html";
            }

            catch (error) {
                localStorage.setItem("tiktokError", error.message);
                window.location.href = "error.html";
                console.log(error.message)
            }
            
        })
        