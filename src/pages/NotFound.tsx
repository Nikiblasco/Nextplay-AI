import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/Misc';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function NotFound({ standalone }: { standalone?: boolean }) {
  useDocumentTitle('Page not found');
  const body = <EmptyState icon="flag" title="Offside. This page doesn’t exist." body="The link may be old, or the page moved." action={<ButtonLink to="/app" variant="primary" icon="home">Back to home</ButtonLink>} />;
  return standalone ? <div style={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', padding: 16 }}><div style={{ width: 'min(560px, 100%)' }}>{body}</div></div> : body;
}
