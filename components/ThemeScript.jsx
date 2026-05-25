// This component injects an inline script that runs synchronously
// BEFORE React hydrates — preventing any flash of wrong theme.
export default function ThemeScript() {
  const script = `
    (function() {
      try {
        var saved = localStorage.getItem('portfolio-theme');
        var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        var theme = saved || (prefersDark ? 'dark' : 'light');
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        // CSS vars for toaster (can't use Tailwind in layout)
        var r = document.documentElement.style;
        if (theme === 'dark') {
          r.setProperty('--toast-bg', '#111827');
          r.setProperty('--toast-color', '#F8FAFC');
          r.setProperty('--toast-border', 'rgba(96,165,250,0.2)');
        } else {
          r.setProperty('--toast-bg', '#FFFFFF');
          r.setProperty('--toast-color', '#0F172A');
          r.setProperty('--toast-border', '#CBD5E1');
        }
      } catch(e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
