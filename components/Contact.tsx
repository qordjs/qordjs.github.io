import { profile } from '@/content/profile';
import { EmailLink } from './EmailLink';
import { ExternalLink } from './ExternalLink';
import { Section } from './Section';

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <ul className="space-y-2">
        <li>
          이메일: <EmailLink />
        </li>
        <li>
          GitHub:{' '}
          <ExternalLink href={profile.github}>
            {profile.github.replace('https://', '')}
          </ExternalLink>
        </li>
      </ul>
    </Section>
  );
}
