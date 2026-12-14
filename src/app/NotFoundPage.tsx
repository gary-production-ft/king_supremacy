import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/layout/Container';
import { PageTransition } from '@/components/motion/PageTransition';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { usePageMeta } from '@/hooks/usePageMeta';

export function NotFoundPage(): ReactElement {
  usePageMeta({
    title: '404 — Frame Not Found — KING Documentary',
    description: 'The requested archival route does not exist.',
    path: '/404',
  });
  return (
    <PageTransition>
      <section className="py-32 md:py-44">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="404"
            title="Frame Not Found"
            description="The requested archival route does not exist."
          />
          <Link to="/" className="inline-block">
            <Button variant="secondary">Return to Opening Frame</Button>
          </Link>
        </Container>
      </section>
    </PageTransition>
  );
}

export default NotFoundPage;
