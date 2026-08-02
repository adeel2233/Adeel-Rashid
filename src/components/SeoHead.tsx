import React, { useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const SeoHead: React.FC = () => {
  useEffect(() => {
    // Document Title
    const siteTitle = `${PERSONAL_INFO.fullName} | Full Stack Web Developer & Digital Marketing Strategist`;
    document.title = siteTitle;

    // Site Description
    const description = `Full Stack Web Developer & Digital Marketing Strategist with an MPhil in Physics. Specializing in high-performance React/Next.js web applications, WordPress & WooCommerce, technical SEO, and conversion growth marketing funnels for global clients.`;
    
    // Keywords
    const keywords = `Syed Muhammad Adeel Rashid, Full Stack Web Developer, Digital Marketing Strategist, WordPress Developer, WooCommerce Expert, Technical SEO Specialist, MPhil Physics, React Developer, Web Engineering, Freelance Developer Pakistan`;

    const ogImageUrl = window.location.origin + PERSONAL_INFO.profileImage;
    const currentUrl = window.location.href;

    const metaTagsMap: Record<string, string> = {
      description,
      keywords,
      author: PERSONAL_INFO.fullName,
      robots: 'index, follow, max-image-preview:large',
      'viewport': 'width=device-width, initial-scale=1.0',
      
      // Open Graph Tags
      'og:type': 'website',
      'og:site_name': `${PERSONAL_INFO.fullName} Portfolio`,
      'og:title': siteTitle,
      'og:description': description,
      'og:image': ogImageUrl,
      'og:url': currentUrl,
      'og:locale': 'en_US',

      // Twitter Card Tags
      'twitter:card': 'summary_large_image',
      'twitter:site': '@adeelrashid_dev',
      'twitter:creator': '@adeelrashid_dev',
      'twitter:title': siteTitle,
      'twitter:description': description,
      'twitter:image': ogImageUrl
    };

    // Dynamically update or create meta tags
    Object.entries(metaTagsMap).forEach(([nameOrProp, content]) => {
      let element = document.querySelector(`meta[name="${nameOrProp}"], meta[property="${nameOrProp}"]`);
      if (!element) {
        element = document.createElement('meta');
        if (nameOrProp.startsWith('og:')) {
          element.setAttribute('property', nameOrProp);
        } else {
          element.setAttribute('name', nameOrProp);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });

    // Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // JSON-LD Structured Data Schema
    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${currentUrl}#person`,
          name: PERSONAL_INFO.fullName,
          jobTitle: 'Full Stack Web Developer & Digital Marketing Strategist',
          description: description,
          image: ogImageUrl,
          url: currentUrl,
          sameAs: [
            PERSONAL_INFO.github,
            PERSONAL_INFO.linkedin,
            PERSONAL_INFO.twitter
          ],
          alumniOf: {
            '@type': 'EducationalOrganization',
            name: 'MPhil in Physics'
          },
          knowsAbout: [
            'Full Stack Web Development',
            'React.js',
            'Next.js',
            'TypeScript',
            'WordPress & WooCommerce',
            'Technical SEO',
            'Digital Marketing Strategy',
            'Conversion Growth Funnels'
          ]
        },
        {
          '@type': 'WebSite',
          '@id': `${currentUrl}#website`,
          url: currentUrl,
          name: `${PERSONAL_INFO.fullName} Portfolio`,
          publisher: {
            '@id': `${currentUrl}#person`
          }
        }
      ]
    };

    let scriptTag = document.getElementById('json-ld-schema') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(schemaData);

  }, []);

  return null;
};
