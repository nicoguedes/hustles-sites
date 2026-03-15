interface Props {
  title: string;
  content: string;
}

export default function PolicyPage({ title, content }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-8">
        {title}
      </h1>
      <div
        className="prose prose-gray dark:prose-invert max-w-none prose-headings:font-display prose-a:text-brand-600 dark:prose-a:text-brand-400 prose-a:underline"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}
