import MarkdownRenderer from '../MarkdownRenderer';

const sampleMarkdown = `# Sample Analysis Report

## Executive Summary

This is a **demonstration** of the markdown rendering capabilities with *proper styling* for enterprise applications.

### Key Findings

- First important finding
- Second critical observation
- Third notable pattern

### Code Example

\`\`\`javascript
const analyzeBreak = (data) => {
  return data.filter(item => item.diff !== 0);
};
\`\`\`

### Data Table

| Metric | Value | Status |
|--------|-------|--------|
| Accuracy | 98.5% | ✓ Good |
| Coverage | 100% | ✓ Complete |

> **Note:** This is a blockquote demonstrating important callouts in the analysis.

---

For more information, visit [our documentation](https://example.com).
`;

export default function MarkdownRendererExample() {
  return (
    <div className="p-8 bg-background max-w-4xl">
      <MarkdownRenderer content={sampleMarkdown} />
    </div>
  );
}
