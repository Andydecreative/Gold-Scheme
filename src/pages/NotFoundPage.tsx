import { ButtonLink } from '../components/Button';
import { Container } from '../components/Layout';
import { usePageTitle } from '../lib/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('Page not found');
  return (
    <Container className="py-28">
      <h1 className="text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-charcoal/75">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8"><ButtonLink to="/">Back to home</ButtonLink></div>
    </Container>
  );
}
