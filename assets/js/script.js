document.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector(".import");
  if (!container) return;

  try {
    const res = await fetch("https://api.are.na/v2/channels/walk-on-gardening/contents?per=100");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    console.log(data);

    const blocks = data.contents || data;

    blocks.forEach((block) => {
      if (block.class === "Image" && block.image) {
        const link = document.createElement("a");
        link.href = block.source?.url || block.image?.original?.url || "#";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const img = document.createElement("img");
        img.src =
          block.image?.display?.url ||
          block.image?.large?.url ||
          block.image?.original?.url;

        img.alt = block.title || "Are.na image";

        link.appendChild(img);
        container.appendChild(link);
      }
    });
  } catch (err) {
    console.error("Are.na 불러오기 실패:", err);
    container.innerHTML = "<p>이미지를 불러오지 못했습니다.</p>";
  }
});