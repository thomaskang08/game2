import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { NotebookPen, SearchIcon, SettingsIcon } from 'lucide-react';
import { isImageOnly } from './EvidenceList';
import { imageUrl } from '../utils/imageUrl';
import { isChinese } from '../utils/search';
// Icons a document can draw in its text, as ![](icon:name).
const INLINE_ICONS = {
  'icon:notebook': { Icon: NotebookPen, label: 'Notebook' },
  'icon:search': { Icon: SearchIcon, label: 'Search' },
  'icon:settings': { Icon: SettingsIcon, label: 'Settings' },
};

// Wraps whole-word matches of the searched terms in <mark>.
const highlightPlugin = terms => () => tree => {
  // Whole words in Latin text; Chinese, written without spaces, anywhere.
  const latin = terms.filter(term => !isChinese(term));
  const chinese = terms.filter(isChinese);
  const pattern = new RegExp(
    `(${[...(latin.length ? [`\\b(?:${latin.join('|')})\\b`] : []), ...chinese].join('|')})`,
    'gi'
  );
  const walk = node => {
    if (!node.children) return;
    node.children = node.children.flatMap(child => {
      if (child.type !== 'text') {
        walk(child);
        return [child];
      }
      return child.value
        .split(pattern)
        .map((part, index) =>
          index % 2 === 1
            ? {
                type: 'element',
                tagName: 'mark',
                properties: {},
                children: [{ type: 'text', value: part }],
              }
            : { type: 'text', value: part }
        )
        .filter(part => part.type === 'element' || part.value !== '');
    });
  };
  walk(tree);
};

export default function MarkdownRenderer({
  content,
  onImageClick,
  highlightTerms,
}) {
  const shouldAddPadding = !isImageOnly(content);
  return (
    <>
      {/* Words selected in here can be searched or added to the notes. */}
      <div data-doc-text className="contents">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={
            highlightTerms?.length ? [highlightPlugin(highlightTerms)] : []
          }
          urlTransform={url => url}
          components={{
            a: ({ href, children, ...props }) => {
              const decodedHref = href ? decodeURIComponent(href) : '';
              return (
                <span
                  className="underline decoration-dashed decoration-gray-600 decoration-[1.5px] underline-offset-2 cursor-help"
                  data-tooltip-id="link-tooltip"
                  data-tooltip-content={decodedHref}
                  onClick={e => e.preventDefault()}
                  {...props}
                >
                  {children}
                </span>
              );
            },
            // ![](icon:name) draws the icon of the notebook button or of the
            // panel's Search or Settings tab.
            img: ({ ...props }) =>
              INLINE_ICONS[props.src] ? (
                (() => {
                  const { Icon, label } = INLINE_ICONS[props.src];
                  return (
                    <Icon
                      size={16}
                      aria-label={label}
                      className="inline-block align-[-2px] mx-0.5"
                    />
                  );
                })()
              ) : (
                <img
                  {...props}
                  src={imageUrl(props.src)}
                  className={`w-full max-w-full object-contain cursor-pointer hover:opacity-80 transition-opacity ${shouldAddPadding ? 'py-2' : ''}`}
                  onClick={e => onImageClick?.(imageUrl(props.src), e)}
                />
              ),
            // ~~words~~ marks a passage: underlined and italic.
            del: props => (
              <span
                className="italic underline underline-offset-4"
                {...props}
              />
            ),
            mark: props => (
              <mark className="bg-amber-300 rounded-sm" {...props} />
            ),
            h1: props => (
              <h1 className="text-[1.125em] font-bold mb-2 mt-3" {...props} />
            ),
            h2: props => (
              <h2 className="text-[1em] font-bold mb-2 mt-2" {...props} />
            ),
            h3: props => (
              <h3 className="text-[0.875em] font-bold mb-1 mt-2" {...props} />
            ),
            // A red stamp, for the Note from Beijing.
            h4: props => (
              <h4
                className="inline-block mb-3 px-2 py-0.5 border-2 border-red-700 text-red-700 font-bold uppercase tracking-widest -rotate-1"
                {...props}
              />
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
      </div>
    </>
  );
}
