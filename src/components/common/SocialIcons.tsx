import React from 'react';
import { NURSERY_CONTACT } from '../../data/nurseryData';

interface IconProps {
  className?: string;
}

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.29-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.4v3.2h2.75V22h3.35z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.25" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M6.94 8.5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88zM5.2 20h3.48V9.97H5.2V20zm5.66-10.03h3.34v1.37h.05c.47-.88 1.6-1.8 3.29-1.8 3.52 0 4.17 2.31 4.17 5.32V20h-3.48v-4.56c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41V20h-3.48V9.97h-.62z" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const PinterestIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.2 2C6.48 2 3 5.82 3 9.97c0 2.04 1.12 4.58 2.9 5.39.27.12.42.07.48-.19.05-.2.28-1.13.38-1.57.03-.14.02-.26-.09-.39-.59-.7-1.06-1.97-1.06-3.16 0-3.05 2.31-6 6.25-6 3.4 0 5.79 2.29 5.79 5.56 0 3.71-1.9 6.28-4.37 6.28-1.36 0-2.38-1.12-2.06-2.5.39-1.65 1.15-3.43 1.15-4.62 0-1.07-.57-1.96-1.76-1.96-1.39 0-2.52 1.44-2.52 3.37 0 1.23.42 2.06.42 2.06s-1.38 5.85-1.63 6.91c-.43 1.83.06 4.79.1 5.05.03.14.19.18.28.07.14-.19 1.94-2.79 2.46-4.68.18-.65.94-3.61.94-3.61.5.94 1.95 1.74 3.49 1.74 4.59 0 7.9-4.18 7.9-9.36C21.5 5.45 17.51 2 12.2 2z" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export interface SocialProfileItem {
  id: 'facebook' | 'instagram' | 'linkedin' | 'x' | 'pinterest' | 'youtube';
  name: string;
  href: string;
  ariaLabel: string;
  boxClass: string;
  Icon: React.FC<IconProps>;
}

const RAW_SOCIAL_PROFILES: SocialProfileItem[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    href: NURSERY_CONTACT.social.facebook,
    ariaLabel: 'Follow Gopala Krishna Nursery on Facebook',
    boxClass: 'bg-[#1877F2] hover:bg-[#1165D8]',
    Icon: FacebookIcon,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: NURSERY_CONTACT.social.instagram,
    ariaLabel: 'Follow Gopala Krishna Nursery on Instagram',
    boxClass:
      'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110',
    Icon: InstagramIcon,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: NURSERY_CONTACT.social.linkedin,
    ariaLabel: 'Connect with Gopala Krishna Nursery on LinkedIn',
    boxClass: 'bg-[#0A66C2] hover:bg-[#084F96]',
    Icon: LinkedInIcon,
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    href: NURSERY_CONTACT.social.x,
    ariaLabel: 'Follow Gopala Krishna Nursery on X',
    boxClass: 'bg-[#14171A] hover:bg-black',
    Icon: XIcon,
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    href: NURSERY_CONTACT.social.pinterest,
    ariaLabel: 'View Gopala Krishna Nursery on Pinterest',
    boxClass: 'bg-[#E60023] hover:bg-[#BD081C]',
    Icon: PinterestIcon,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: NURSERY_CONTACT.social.youtube,
    ariaLabel: 'Subscribe to Gopala Krishna Nursery on YouTube',
    boxClass: 'bg-[#FF0000] hover:bg-[#CC0000]',
    Icon: YouTubeIcon,
  },
];

export const SOCIAL_PROFILES: SocialProfileItem[] = RAW_SOCIAL_PROFILES.filter((item) =>
  Boolean(item.href)
);
