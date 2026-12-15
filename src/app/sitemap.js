import { connectDB } from "@/libs/db";
import Blog from "@/models/Blog";
import { catalogue, categoryList } from "@/Data/products";

export const dynamic = "force-dynamic";

const BASE_URL = "https://displayrackmanufacturer.co.in";

const staticPages = [
  "",
  "about-us",
  "contact-us",
  "display-rack-in-delhi",
  "display-rack-in-gurgaon",
  "display-rack-in-noida",
  "display-rack-manufacturer-in-ghaziabad",
  "gallery",
  "products",
  "privacy-policy",
  "terms-and-conditions",
  "articles",   
];

export default async function sitemap() {
  await connectDB();
  const articles = await Blog.find({ publishDate: { $lte: new Date() } })
    .select("slug publishDate updatedAt")
    .lean();

  const pageUrls = [
    ...staticPages.map((path) => ({
      url: path ? `${BASE_URL}/${path}` : `${BASE_URL}/`,
    })),
    ...catalogue.map((product) => ({
      url: `${BASE_URL}/${product.slug}`,
    })),
    ...categoryList.map((category) => ({
      url: `${BASE_URL}/${category.slug}`,
    })),
    ...articles.map((article) => ({
      url: `${BASE_URL}/articles/${article.slug}`,
      lastModified: article.updatedAt || article.publishDate,
    })),
  ];

  return pageUrls;
}
