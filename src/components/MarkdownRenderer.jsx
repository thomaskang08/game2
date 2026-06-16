import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Tooltip } from 'react-tooltip';
import { isImageOnly } from './EvidenceList';

export default function MarkdownRenderer({ content, onImageClick }) {
  const shouldAddPadding = !isImageOnly(content);
  return (
    <>
      <Tooltip id="link-tooltip" style={{ maxWidth: '100%', width: 'auto' }} />
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        urlTransform={url => url}
        components={{
          a: ({ href, children, ...props }) => {
            const decodedHref = href ? decodeURIComponent(href) : '';
            return (
              <span
                className="underline decoration-dashed decoration-gray-400 decoration-1 cursor-help"
                data-tooltip-id="link-tooltip"
                data-tooltip-content={decodedHref}
                onClick={e => e.preventDefault()}
                {...props}
              >
                {children}
              </span>
            );
          },
          img: ({ ...props }) => (
            <img
              {...props}
              className={`w-full max-w-full object-contain cursor-pointer hover:opacity-80 transition-opacity ${shouldAddPadding ? 'py-2' : ''}`}
              onClick={e => onImageClick?.(props.src, e)}
            />
          ),
          h1: props => (
            <h1 className="text-lg font-bold mb-2 mt-3" {...props} />
          ),
          h2: props => (
            <h2 className="text-base font-bold mb-2 mt-2" {...props} />
          ),
          h3: props => (
            <h3 className="text-sm font-bold mb-1 mt-2" {...props} />
          ),
          p: props => <p className="mb-2 text-md" {...props} />,
          ul: props => (
            <ul className="list-disc ml-6 mb-2 text-md" {...props} />
          ),
          ol: props => (
            <ol className="list-decimal ml-6 mb-2 text-md" {...props} />
          ),
          hr: props => (
            <hr className="my-4 border-t border-gray-400" {...props} />
          ),
          blockquote: props => (
            <blockquote
              className="border-l-4 border-gray-400 pl-4 italic my-2 text-gray-700"
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </>
  );
}
