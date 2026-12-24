export function load() {
  return {
    footer: {
      tagline: 'Studies in Daniel and Revelation from the family at Open Face Fellowship.',
      verse: {
        quote: 'We all, with open face beholding as in a glass the glory of the Lord, are changed into the same image.',
        ref: '2 Corinthians 3:18'
      },
      email: 'hello@openfacefellowship.com',
      // Add { icon, href } entries here once the real profile addresses exist.
      socialLinks: [] as { icon: string; href: string }[],
      copyright: `© ${new Date().getFullYear()} Open Face Fellowship. All Rights Reserved.`
    }
  };
}
