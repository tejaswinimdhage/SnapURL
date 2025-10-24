import { useState, useEffect, useCallback } from 'react';
import api from '../api'; // <-- 1. IMPORT OUR NEW API SERVICE
import {
  Loader2,
  AlertTriangle,
  RefreshCcw,
  Link,
  BarChart3,
  Hash,
  Copy,
  ExternalLink,
  Check,
} from 'lucide-react';

// 2. Make sure the component is named DashboardPage
const DashboardPage = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(null);

  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  const fetchUrls = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/urls`);
      setUrls(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  }, []);

  // ... (Rest of the component is 100% UNCHANGED) ...
  useEffect(() => {
    fetchUrls();
  }, [fetchUrls]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const copyToClipboard = async (text, urlId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedUrl(urlId);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const totalUrls = urls.length;
  const totalVisits = urls.reduce((total, url) => total + url.visits, 0);
  const avgVisits =
    totalUrls > 0 ? (totalVisits / totalUrls).toFixed(1) : 0;

  if (loading && urls.length === 0) {
    return (
      <div className="flex items-center justify-center flex-1 py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Your Dashboard
        </h1>
        <button
          onClick={fetchUrls}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg transition-colors hover:bg-primary/90 text-sm font-medium disabled:opacity-50"
        >
          <RefreshCcw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border p-5 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-foreground/70">Total URLs</h3>
            <Link className="w-5 h-5 text-foreground/50" />
          </div>
          <p className="text-3xl font-bold text-foreground">{totalUrls}</p>
        </div>
        <div className="bg-card border border-border p-5 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-foreground/70">Total Visits</h3>
            <BarChart3 className="w-5 h-5 text-foreground/50" />
          </div>
          <p className="text-3xl font-bold text-foreground">{totalVisits}</p>
        </div>
        <div className="bg-card border border-border p-5 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-foreground/70">Avg. Visits/URL</h3>
            <Hash className="w-5 h-5 text-foreground/50" />
          </div>
          <p className="text-3xl font-bold text-foreground">{avgVisits}</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold tracking-tight text-foreground mt-2">
        All Links
      </h2>

      {urls.length === 0 ? (
        <div className="flex-1 flex items-center justify-center bg-card border border-border rounded-lg p-10">
          <p className="text-foreground/60 text-lg">You haven't shortened any links yet.</p>
        </div>
      ) : (
        <div className="flex-1">
          <div className="block sm:hidden space-y-3">
            {urls.map((url) => (
              <div
                key={url._id}
                className="bg-card rounded-lg p-4 border border-border shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <code className="px-2 py-1 bg-foreground/10 rounded text-sm font-mono text-foreground">
                    {url.short_code}
                  </code>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${url.visits > 0
                      ? "bg-primary/10 text-primary"
                      : "bg-foreground/10 text-foreground/70"
                      }`}
                  >
                    {url.visits} visits
                  </span>
                </div>

                <div className="mb-3">
                  <p className="text-xs text-foreground/60 mb-1">Original URL:</p>
                  <a
                    href={url.original_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm break-all"
                    title={url.original_url}
                  >
                    {url.original_url}
                  </a>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-foreground/60 mb-1">Created:</p>
                  <p className="text-sm text-foreground/90">
                    {formatDate(url.created_at)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`${API_BASE_URL}/${url.short_code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded text-center text-sm transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> Test
                  </a>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `${API_BASE_URL}/${url.short_code}`,
                        url._id
                      )
                    }
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-foreground/10 hover:bg-foreground/20 text-foreground rounded text-sm transition-colors"
                  >
                    {copiedUrl === url._id ? (
                      <Check className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    Copy
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden sm:block bg-card border border-border rounded-lg shadow-sm overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-foreground/5">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">
                    Short URL
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">
                    Original URL
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">
                    Visits
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-foreground/70 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {urls.map((url) => (
                  <tr key={url._id} className="hover:bg-foreground/5">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <code className="px-2 py-1 bg-foreground/10 rounded text-sm font-mono text-foreground">
                          {url.short_code}
                        </code>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs truncate">
                        <a
                          href={url.original_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm"
                          title={url.original_url}
                        >
                          {url.original_url}
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${url.visits > 0
                          ? "bg-primary/10 text-primary"
                          : "bg-foreground/10 text-foreground/70"
                          }`}
                      >
                        {url.visits}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground/70">
                      {formatDate(url.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex items-center gap-4">
                        <a
                          href={`${API_BASE_URL}/${url.short_code}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                          title="Test Short URL"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              `${API_BASE_URL}/${url.short_code}`,
                              url._id
                            )
                          }
                          className="text-foreground/60 hover:text-foreground"
                          title="Copy Short URL"
                        >
                          {copiedUrl === url._id ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;