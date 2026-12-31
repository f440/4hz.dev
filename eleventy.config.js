import { feedPlugin } from "@11ty/eleventy-plugin-rss";

export default function (config) {
  config.addPassthroughCopy("src/style.css");
  const jst = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" });
  config.addFilter("ymd", date => jst.format(date));
  config.addFilter("latest", posts => posts.slice(-10).reverse());

  config.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/posts.xml",
    collection: { name: "posts" },
    metadata: {
      title: "4hz.dev",
      subtitle: "4hz.dev の記事",
      base: "https://4hz.dev/",
      language: "ja",
      author: { name: "4hz.dev" },
    },
  });

  return { dir: { input: "src" } };
}
