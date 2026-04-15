const axios = require("axios");
const cheerio = require("cheerio");
const fs = require("fs");

const scrapeNews = async () => {
  try {
    console.log("Мэдээ татаж байна: https://gogo.mn");

    const response = await axios.get("https://gogo.mn", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    const $ = cheerio.load(response.data);
    const articles = [];

    $("a").each((i, el) => {
      const title = $(el).text().trim().replace(/\s+/g, " ").replace(/^Унших\s*/i, '').replace(/\d+\s*$/g, '').trim();
      const link = $(el).attr("href");

      if (title && link && title.length > 20 && link.startsWith("/r/")) {
        articles.push({
          title,
          link: `https://gogo.mn${link}`,
          scrapedAt: new Date().toISOString(),
        });
      }
    });

    const uniqueArticles = articles.filter(
      (article, index, self) =>
        index === self.findIndex((a) => a.link === article.link),
    );

    console.log(`\nНийт ${uniqueArticles.length} мэдээ олдлоо!`);
    console.log(JSON.stringify(uniqueArticles, null, 2));

    fs.writeFileSync(
      "news.json",
      JSON.stringify(uniqueArticles, null, 2),
      "utf8",
    );
    console.log("\nnews.json файлд хадгаллаа!");
  } catch (error) {
    console.error("Алдаа:", error.message);
  }
};

scrapeNews();
