import type { ReactNode } from 'react';
import { PageTransition } from './PageTransition';
import { Container, PageHero, Section } from './ui';

export function LegalPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <PageTransition>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <Section>
        <Container narrow>
          <div className="prose">{children}</div>
        </Container>
      </Section>
    </PageTransition>
  );
}
