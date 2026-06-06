import { notFound } from 'next/navigation';
import { getArticle, ARTICLES } from '@/data/articles';
import ArticlePage from './ArticlePage';

export function generateStaticParams() {
  return ARTICLES.map(a => ({ id: a.id }));
}

export default function Page({ params }: { params: { id: string } }) {
  const article = getArticle(params.id);
  if (!article) notFound();
  return <ArticlePage article={article} />;
}
