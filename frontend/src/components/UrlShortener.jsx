import { useState } from 'react';
import api from '../api';
import { Link as RouterLink } from 'react-router-dom';
import {
  Link,
  Zap,
  BarChart,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  AlertTriangle,
  Lock,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const UrlShortener = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const { isAuthenticated } = useAuthStore();

  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCopied(false);
    if (!originalUrl.trim()) {
      setError('Please enter a URL');
      return;
    }
    setLoading(true);
    setError('');
    setShortenedUrl('');
    try {
      const response = await api.post(`/api/shorten`, {
        original_url: originalUrl.trim(),
      });
      setShortenedUrl(response.data.short_url);
      setError('');
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Please log in to shorten URLs.");
      } else {
        setError(err.response?.data?.error || 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (!shortenedUrl) return;
    try {
      await navigator.clipboard.writeText(shortenedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      setError('Failed to copy URL to clipboard.');
    }
  };

  const resetForm = () => {
    setOriginalUrl('');
    setShortenedUrl('');
    setError('');
    setCopied(false);
  };


  return (
    <div className="w-full flex flex-col gap-20 md:gap-28">
      <section className="flex flex-col items-center text-center pt-12 md:pt-20">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
          SnapURL
        </h1>
        <p className="mt-4 text-lg md:text-xl text-foreground/70 max-w-2xl">
          A fast, simple, and powerful URL shortener to help you share
          and track your links with ease.
        </p>

        {isAuthenticated ? (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-2xl mt-8 md:mt-12"
          >
            <div className="flex relative">
              <input
                type="url"
                id="url"
                value={originalUrl}
                onChange={(e) => setOriginalUrl(e.target.value)}
                placeholder="https://example.com/very/long/url-to-shorten"
                className="w-full h-14 pl-6 pr-36 rounded-full bg-card text-foreground border border-border focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                disabled={loading}
                aria-label="Your long URL"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 h-auto px-6 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  'Shorten'
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="w-full max-w-2xl mt-8 md:mt-12 p-8 bg-card border border-border rounded-lg flex flex-col items-center gap-4">
            <Lock className="w-10 h-10 text-primary" />
            <h3 className="text-xl font-semibold text-foreground">
              Please Login to Shorten Links
            </h3>
            <p className="text-foreground/70">
              Create an account to manage and track all your SnapURLs.
            </p>
            <RouterLink
              to="/login"
              className="mt-2 h-12 flex items-center justify-center px-8 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Login or Register
            </RouterLink>
          </div>
        )}

        <div className="w-full max-w-2xl mt-6 h-20">
          {error && (
            <div className="flex items-center justify-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}
          {shortenedUrl && (
            <div className="p-3 bg-card border border-border rounded-lg shadow-sm animate-in fade-in-0 slide-in-from-top-4 duration-300">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={shortenedUrl}
                  readOnly
                  className="flex-1 p-0 text-lg font-medium bg-transparent text-foreground border-none outline-none focus:ring-0"
                  aria-label="Shortened URL"
                />
                <button
                  onClick={copyToClipboard}
                  className="p-2 rounded-md hover:bg-foreground/10 text-foreground/70 transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
                <a
                  href={shortenedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-md hover:bg-foreground/10 text-foreground/70 transition-colors"
                  title="Test link"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
              <button
                onClick={resetForm}
                className="mt-2 text-sm text-primary hover:underline"
              >
                Shorten another URL
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="w-full">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            More Than Just a Short Link
          </h2>
          <p className="mt-3 text-lg text-foreground/70 max-w-xl">
            Our platform provides the tools you need to connect, track,
            and manage all your links.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start bg-card border border-border p-6 rounded-lg shadow-sm">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-xl font-semibold">Blazing Fast</h3>
            <p className="mt-2 text-foreground/70">
              Get your shortened links in milliseconds. Our service is
              optimized for speed and reliability.
            </p>
          </div>
          <div className="flex flex-col items-start bg-card border border-border p-6 rounded-lg shadow-sm">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <BarChart className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-xl font-semibold">Link Analytics</h3>
            <p className="mt-2 text-foreground/70">
              Track how many clicks your links receive. Understand your
              audience with simple, clear data.
            </p>
          </div>
          <div className="flex flex-col items-start bg-card border border-border p-6 rounded-lg shadow-sm">
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <Link className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-xl font-semibold">Custom Links</h3>
            <p className="mt-2 text-foreground/70">
              Create branded, memorable links that build trust with your
              audience. (Coming Soon!)
            </p>
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-border/40 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} SnapURL. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="https://github.com/tejaswinimdhage/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/80 hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <a href="#" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-foreground/80 hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default UrlShortener;