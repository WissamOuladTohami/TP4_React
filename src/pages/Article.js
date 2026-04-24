import ArticleDetail from '../components/ArticleDetail';

/**
 * Page wrapper for the article detail view.
 *
 * @param {{ id: number, titre: string, contenu: string }[]} articles
 */
function Article({ articles }) {
  return (
    <div className="page article-page">
      <ArticleDetail articles={articles} />
    </div>
  );
}

export default Article;
