import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const CodeBlock = ({ code, language }) => {
  return (
    <SyntaxHighlighter
      language={language || 'javascript'}
      style={oneDark}
      customStyle={{
        borderRadius: '0.75rem',
        fontSize: '0.8rem',
        margin: 0,
        background: '#030712',
        border: '1px solid #1f2937',
        maxHeight: '400px',
      }}
      showLineNumbers
      wrapLongLines
    >
      {code || ''}
    </SyntaxHighlighter>
  );
};

export default CodeBlock;