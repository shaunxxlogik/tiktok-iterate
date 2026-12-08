const downloadAgain = document.getElementById("download-again");
downloadAgain.addEventListener("click", function () {
    window.location.href = "index.html";
});

const storedData = localStorage.getItem("tiktokVideoData"); // Getting the VideoData from LocalStorage

if (!storedData) {
    window.location.href = "index.html";
} else {
    const videoData = JSON.parse(storedData); // SInce the data was converted to a string to store in local storage, we're converting it back to useable data

    // Displaying the video data on the page
    const thumbnail = document.getElementById("video-thumbnail");
    const caption = document.getElementById("video-caption");

    thumbnail.src = videoData.cover;
    thumbnail.alt = videoData.title;
    caption.textContent = videoData.title;

    async function downloadFile(fileUrl, fileName) {
        const response = await fetch(fileUrl);
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);

        // creates an 'a' element for download
        const tempLink = document.createElement("a");
        tempLink.href = blobUrl;
        tempLink.download = fileName;

        // calls, uses, and removes the element
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);

        URL.revokeObjectURL(blobUrl);
    }

    // Downloading the files through an event listener And using the downloadFile function
    const hdBtn = document.getElementById("hd-btn");
    const watermarkBtn = document.getElementById("Watermark-btn");
    const mp3Btn = document.getElementById("mp3-btn");

    hdBtn.addEventListener("click", function () {
        downloadFile(videoData.hdplay, videoData.title);
    });

    watermarkBtn.addEventListener("click", function () {
        downloadFile(videoData.play, videoData.title);
    });

    mp3Btn.addEventListener("click", function () {
        downloadFile(videoData.music, videoData.title);
    });
}
