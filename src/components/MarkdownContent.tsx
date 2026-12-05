import React from 'react';
import { Link } from 'react-router-dom';
import { getSafeUrl } from '../data/content';

interface MarkdownContentProps {
  content: string;
  className?: string;
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={key++} className="font-bold text-gray-900">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={key++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const label = linkMatch[1];
        const safe = getSafeUrl(linkMatch[2]);
        if (safe) {
          if (safe.isInternal) {
            nodes.push(
              <Link key={key++} to={safe.href} className="text-juplu-cyan hover:underline font-semibold">
                {label}
              </Link>
            );
          } else {
            nodes.push(
              <a
                key={key++}
                href={safe.href}
                target={safe.href.startsWith('http') ? '_blank' : undefined}
                rel={safe.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-juplu-cyan hover:underline font-semibold"
              >
                {label}
              </a>
            );
          }
        } else {
          nodes.push(label);
        }
      } else {
        nodes.push(token);
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export const MarkdownContent: React.FC<MarkdownContentProps> = ({ content, className = '' }) => {
  if (!content.trim()) return null;

  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];
  let paragraphLines: string[] = [];
  let blockKey = 0;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      elements.push(
        <p key={blockKey++} className="leading-relaxed">
          {renderInline(paragraphLines.join(' '))}
        </p>
      );
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={blockKey++} className="list-disc pl-5 space-y-1.5 text-gray-600">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      elements.push(
        <h3 key={blockKey++} className="text-lg font-bold text-gray-900 pt-2">
          {renderInline(line.slice(4))}
        </h3>
      );
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      elements.push(
        <h2 key={blockKey++} className="text-xl font-bold text-gray-900 border-l-4 border-juplu-cyan pl-3 pt-1">
          {renderInline(line.slice(3))}
        </h2>
      );
      continue;
    }

    if (line.startsWith('# ')) {
      flushParagraph();
      flushList();
      elements.push(
        <h2 key={blockKey++} className="text-2xl font-extrabold text-gray-900 border-l-4 border-juplu-cyan pl-3">
          {renderInline(line.slice(2))}
        </h2>
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      listItems.push(line.replace(/^[-*]\s+/, ''));
      continue;
    }

    flushList();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushList();

  return <div className={`space-y-4 ${className}`}>{elements}</div>;
};
