import { Helmet } from "react-helmet-async";

const SEO = ({
  title = "SmallBazaar - Online Shopping for Fashion, Electronics, Beauty & More",
  description = "Shop fashion, beauty, groceries, furniture, electronics and more on SmallBazaar. Explore trending products, top brands and everyday deals.",
  keywords = "SmallBazaar, online shopping, ecommerce, fashion, electronics, beauty, groceries, furniture, India",
  image = "https://rcsmallbazaar.netlify.app/SmallBazaar1.png",
  url = "https://rcsmallbazaar.netlify.app/",
  type = "website",
  schema = null,
}) => {
  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Rohit Chauhan" />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="SmallBazaar" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schema ? (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      ) : null}
    </Helmet>
  );
};

export default SEO;
