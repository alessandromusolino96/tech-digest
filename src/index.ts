import { fetchFeed, formatArticles } from "./feed.js";

async function main(): Promise<void> {
  const feed = await fetchFeed();
  const { feedTitle, articles } = formatArticles(feed);

  console.log(`\n📰 ${feedTitle}\n`);
  console.log("-".repeat(50));

  articles.forEach(({ title, link }, index) => {
    console.log(`${index + 1}. ${title}`);
    console.log(`  🔗 ${link ?? "-"}\n`);
  });
}

main();
