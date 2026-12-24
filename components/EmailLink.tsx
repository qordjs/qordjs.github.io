import { profile } from '@/content/profile';

export function EmailLink() {
  return (
    <a
      href={`mailto:${profile.email}`}
      className="font-medium text-accent underline underline-offset-4 hover:decoration-2"
    >
      {profile.email}
    </a>
  );
}
