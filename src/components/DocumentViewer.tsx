


import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown, { Options } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import mermaid from 'mermaid';
import './DocumentViewer.css';

const DocumentViewer: React.FC = () => {
  const params = useParams();
  const path = (params['*'] as string | undefined) || '';
  const [content, setContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Initialize mermaid
    mermaid.initialize({ startOnLoad: true });

    // Load the markdown content
    const loadContent = async () => {
      try {
        if (!path) {
          throw new Error('No path provided');
        }

        // In a real app, we would fetch this from the server
        // For now, we'll use a mock based on the path
        const fullPath = `/workspace/document-store/docs${path}`;

        // Check if the file exists
        const response = await fetch(fullPath);
        if (!response.ok) {
          throw new Error(`File not found: ${fullPath}`);
        }

        const text = await response.text();
        setContent(text);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Unknown error occurred');
        }
        console.error('Error loading document:', err);
      }
    };

    loadContent();
  }, [path]);

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!content) {
    return <div>Loading...</div>;
  }

  // Remove unused mermaidRender function

  const components: Options['components'] = {
    // Custom component for handling mermaid diagrams
    code({ node, className, children, ...props }) {
      const match = /language-mermaid/.test(className || '');
      if (match) {
        return (
          <div className="mermaid">
            {children}
          </div>
        );
      }
      return <code className={className} {...props}>
              {children}
            </code>;
    }
  };

  return (
    <div className="document-viewer">
      <ReactMarkdown
        children={content}
        remarkPlugins={[remarkGfm]}
        components={components}
      />
    </div>
  );
};

export default DocumentViewer;


