export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/assets/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/assets/images": "assets/images" });
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy({ "src/google6d6a27f35fc7e8f8.html.txt": "google6d6a27f35fc7e8f8.html" });
  return { dir: { input: "src", output: "_site" } };
}
