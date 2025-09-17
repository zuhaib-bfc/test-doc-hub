

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './DocumentBrowser.css';

interface FileNode {
  name: string;
  type: 'file' | 'directory';
  path: string;
  children?: FileNode[];
}

const DocumentBrowser: React.FC = () => {
  const [fileTree, setFileTree] = useState<FileNode | null>(null);

  useEffect(() => {
    // Load the file structure from the docs directory
    const loadFileTree = async () => {
      try {
        // In a real app, we would fetch this from the server
        const tree: FileNode = {
          name: 'docs',
          type: 'directory',
          path: '/docs',
          children: [
            {
              name: 'project-overview',
              type: 'directory',
              path: '/docs/project-overview',
              children: [
                {
                  name: 'README.md',
                  type: 'file',
                  path: '/docs/project-overview/README.md'
                }
              ]
            },
            {
              name: 'requirements',
              type: 'directory',
              path: '/docs/requirements',
              children: [
                {
                  name: 'functional.md',
                  type: 'file',
                  path: '/docs/requirements/functional.md'
                },
                {
                  name: 'non-functional.md',
                  type: 'file',
                  path: '/docs/requirements/non-functional.md'
                }
              ]
            },
            {
              name: 'design',
              type: 'directory',
              path: '/docs/design',
              children: []
            },
            {
              name: 'development',
              type: 'directory',
              path: '/docs/development',
              children: []
            },
            {
              name: 'testing',
              type: 'directory',
              path: '/docs/testing',
              children: []
            }
          ]
        };
        setFileTree(tree);
      } catch (error) {
        console.error('Error loading file tree:', error);
      }
    };

    loadFileTree();
  }, []);

  const renderFileNode = (node: FileNode) => {
    if (node.type === 'directory') {
      return (
        <li key={node.path} className="directory">
          <span onClick={() => toggleDirectory(node.path)}>{node.name}</span>
          {node.children && node.children.length > 0 && isOpen(node.path) && (
            <ul className="nested">
              {node.children.map(child => renderFileNode(child))}
            </ul>
          )}
        </li>
      );
    } else {
      return (
        <li key={node.path} className="file">
          <Link to={node.path}>{node.name}</Link>
        </li>
      );
    }
  };

  const [openDirectories, setOpenDirectories] = useState<string[]>([]);

  const isOpen = (path: string) => openDirectories.includes(path);

  const toggleDirectory = (path: string) => {
    setOpenDirectories(prev =>
      prev.includes(path)
        ? prev.filter(p => p !== path)
        : [...prev, path]
    );
  };

  if (!fileTree) {
    return <div>Loading...</div>;
  }

  return (
    <div className="document-browser">
      <h2>Document Structure</h2>
      <ul className="file-tree">
        {fileTree.children?.map(child => renderFileNode(child))}
      </ul>
    </div>
  );
};

export default DocumentBrowser;

