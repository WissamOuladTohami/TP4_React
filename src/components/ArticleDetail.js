import { useParams, Link } from 'react-router-dom';

/**
 * Shows a single article based on the `:id` route param.
 *
 * @param {{ id: number, titre: string, contenu: string }[]} articles
 */
function ArticleDetail({ articles }) {
  const { id } = useParams();

  // Route params are strings; normalize the article id to compare safely.
  const article = articles.find((a) => a.id.toString() === id);

  if (!article) {
    return (
      <div className="article-detail">
        <p>Article non trouvé.</p>
        <Link to="/" className="back-link">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="article-detail">
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>
      <Link to="/" className="back-link">
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default ArticleDetail;
