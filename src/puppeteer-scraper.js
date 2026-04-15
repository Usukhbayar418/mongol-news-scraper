const puppeteer = require("puppeteer");
const fs = require("fs");

const scrapeNews = async () => {
  console.log("Browser нээж байна...");

  const browser = await puppeteer.launch({
    headless: false,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();

    await page.setUserAgent(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    );

    console.log("gogo.mn татаж байна...");
    await page.goto("https://gogo.mn", { waitUntil: "networkidle2" });

    // Scroll хийнэ
    console.log("Scroll хийж байна...");
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        const distance = 300;
        const timer = setInterval(() => {
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= 15000) {
            clearInterval(timer);
            resolve();
          }
        }, 500);
      });
    });

    // Товч гарч ирэх хүртэл хүлээнэ
    console.log('"Цааш үзэх" товч хүлээж байна...');
    await page.waitForSelector("a.btn-more", { timeout: 5000 });
    console.log('"Цааш үзэх" товч олдлоо!');

    // 3 удаа дарна
    for (let i = 0; i < 7; i++) {
      try {
        const btn = await page.$("a.btn-more");
        if (!btn) {
          console.log(`  → Товч харагдахгүй байна`);
          break;
        }

        // JavaScript-ээр click хийнэ
        await page.evaluate(() => {
          document.querySelector("a.btn-more").click();
        });

        console.log(`  → "Цааш үзэх" ${i + 1} удаа дарлаа`);
        await new Promise((resolve) => setTimeout(resolve, 3000));
      } catch (e) {
        console.log("  → Алдаа:", e.message);
        break;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Мэдээ цуглуулах
    await page.waitForSelector("h3.uk-text-bold", { timeout: 10000 });

    const articles = await page.evaluate(() => {
      const results = [];

      document.querySelectorAll("h3.uk-text-bold").forEach((el) => {
        const title = el.innerText.trim().replace(/\s+/g, " ");
        const link =
          el.closest("a")?.href || el.parentElement?.querySelector("a")?.href;

        if (title && title.length > 10) {
          results.push({
            title,
            link: link || "",
            scrapedAt: new Date().toISOString(),
          });
        }
      });

      return results;
    });

    // Давхардал арилгах
    const uniqueArticles = articles.filter(
      (article, index, self) =>
        index === self.findIndex((a) => a.link === article.link),
    );

    console.log(`\nНийт ${uniqueArticles.length} мэдээ олдлоо!`);
    console.log(JSON.stringify(uniqueArticles, null, 2));

    fs.writeFileSync(
      "puppeteer-news.json",
      JSON.stringify(uniqueArticles, null, 2),
      "utf8",
    );
    console.log("\npuppeteer-news.json файлд хадгаллаа!");
  } catch (error) {
    console.error("Алдаа: ", error.message);
  } finally {
    await browser.close();
    console.log("Browser хаагдлаа");
  }
};

scrapeNews();
