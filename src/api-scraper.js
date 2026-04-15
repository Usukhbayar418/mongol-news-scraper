const axios = require("axios");
const fs = require("fs");

const scrapeByDate = async (date) => {
  try {
    const url = `https://gogo.mn/cache/news-shinemedee?size=20&lastNewsDate=${date}%2023:59:59`;
    console.log(`${date} өдрийн мэдээ татаж байна...`);

    const response = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Referer: "https://gogo.mn/",
      },
    });

    return response.data.shinemedee_list || [];
  } catch (error) {
    console.error(`Алдаа (${date}):`, error.message);
    return [];
  }
};

const scrapeMultipleDays = async () => {
  const dates = [
    "2026-04-15",
    "2026-04-14",
    "2026-04-13",
    "2026-04-12",
    "2026-04-11",
    "2026-04-10",
  ];

  let allNews = [];

  for (const date of dates) {
    const news = await scrapeByDate(date);
    allNews = [...allNews, ...news];
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log(`\nНийт ${allNews.length} мэдээ олдлоо!`);
  fs.writeFileSync("news-api.json", JSON.stringify(allNews, null, 2), "utf8");
  console.log("news-api.json файлд хадгаллаа!");
};

scrapeMultipleDays();
