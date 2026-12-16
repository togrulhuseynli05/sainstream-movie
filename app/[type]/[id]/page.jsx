import { notFound } from 'next/navigation';
import DetailHero from '../../../components/detail/DetailHero';
import StoryLine from '../../../components/detail/StoryLine';
import TopCast from '../../../components/detail/TopCast';
import ContentTabs from '../../../components/detail/ContentTabs';
import SimilarMovies from '../../../components/detail/SimilarMovies';
import { fetchDetail } from '../../../lib/tmdb';

export default async function DetailPage({ params }) {
  const { type, id } = await params;

  if (type !== 'movie' && type !== 'series') notFound();

  const detail = await fetchDetail(type, id);
  if (!detail) notFound();

  return (
    <main>
      <DetailHero detail={detail} />
      <StoryLine text={detail.storyline} />
      <TopCast cast={detail.cast} />
      <ContentTabs tvId={detail.type === 'series' ? detail.id : null} seasons={detail.seasons} />
      <SimilarMovies movies={detail.similar} />
    </main>
  );
}