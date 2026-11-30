/*
Component for a specific credit within my database. An LLM worked this up for me, because the 
Credit kept showing an href link instead of just keeping the link as one-word.
The toSafeHref function validates and sanitizes the URL before placing it into an 
HTML href attribute.
*/
function toSafeHref(href) {
  return /^https?:\/\//i.test(href ?? '') ? href : null;
}

export default function CreditText({ text }) {
  if (!text) return null;
  if (!text.includes('<')) return text;

  const parsed = new DOMParser().parseFromString(text, 'text/html');

  return Array.from(parsed.body.childNodes).map((node, i) => {
    if (node.nodeName === 'A') {
      const href = toSafeHref(node.getAttribute('href'));
      if (!href) return node.textContent;
      return (
        <a key={i} href={href} className="credit-link" target="_blank" rel="noopener noreferrer">
          {node.textContent}
        </a>
      );
    }
    return node.textContent;
  });
}
