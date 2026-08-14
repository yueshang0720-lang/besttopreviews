/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://besttopreviews.com",
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  sitemapSize: 5000,
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/api/*"],
};
