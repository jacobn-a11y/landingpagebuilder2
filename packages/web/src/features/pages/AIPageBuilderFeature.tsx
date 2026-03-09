/**
 * AI Page Builder - Inspiration-first chat interface.
 * Paste URLs, add inspirations, describe your goal, generate and re-prompt.
 */

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, type InspirationInput } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/contexts/ToastContext';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sparkles,
  Link2,
  ImagePlus,
  Trash2,
  ExternalLink,
  Loader2,
  ArrowLeft,
} from 'lucide-react';

function genId(): string {
  return `insp_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function AIPageBuilderFeature() {
  const navigate = useNavigate();
  const { showError, showSuccess } = useToast();
  const { canEdit } = useAuth();
  const [inspirations, setInspirations] = useState<InspirationInput[]>([]);
  const [goalDescription, setGoalDescription] = useState('');
  const [contentJson, setContentJson] = useState<object | null>(null);
  const [repromptText, setRepromptText] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingUrl, setFetchingUrl] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [pageName, setPageName] = useState('');
  const [saving, setSaving] = useState(false);

  const loadConfig = useCallback(async () => {
    try {
      const { hasAnthropicApiKey } = await api.ai.getConfig();
      setHasApiKey(hasAnthropicApiKey);
    } catch {
      setHasApiKey(false);
    }
  }, []);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  const handleFetchUrl = async () => {
    const url = urlInput.trim();
    if (!url) return;
    setFetchingUrl(true);
    try {
      const result = await api.ai.fetchUrl(url);
      setInspirations((prev) => [
        ...prev,
        {
          id: genId(),
          type: 'url',
          url,
          screenshotBase64: result.screenshotBase64,
          extractedHtml: result.extractedHtml,
          title: result.title,
          annotation: '',
        },
      ]);
      setUrlInput('');
      showSuccess('Page fetched. Add what you like about it below.');
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Failed to fetch URL');
    } finally {
      setFetchingUrl(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      const b64 = (reader.result as string).split(',')[1];
      if (b64) {
        setInspirations((prev) => [
          ...prev,
          {
            id: genId(),
            type: 'image',
            imageBase64: b64,
            annotation: '',
          },
        ]);
        showSuccess('Image added. Describe what you like about it.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const updateAnnotation = (id: string, annotation: string) => {
    setInspirations((prev) =>
      prev.map((i) => (i.id === id ? { ...i, annotation } : i))
    );
  };

  const removeInspiration = (id: string) => {
    setInspirations((prev) => prev.filter((i) => i.id !== id));
  };

  const handleGenerate = async () => {
    if (inspirations.length === 0 || !goalDescription.trim()) {
      showError('Add at least one inspiration and describe your page goal.');
      return;
    }
    if (!hasApiKey) {
      showError('Add your Anthropic API key in Settings first.');
      return;
    }
    setLoading(true);
    try {
      const { contentJson: generated } = await api.ai.generate(
        inspirations,
        goalDescription.trim()
      );
      setContentJson(generated);
      showSuccess('Page generated! Refine with re-prompts or open in editor.');
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Generation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleReprompt = async () => {
    if (!contentJson || !repromptText.trim()) return;
    if (!hasApiKey) {
      showError('Add your Anthropic API key in Settings first.');
      return;
    }
    setLoading(true);
    try {
      const { contentJson: updated } = await api.ai.reprompt(
        contentJson,
        repromptText.trim()
      );
      setContentJson(updated);
      setRepromptText('');
      showSuccess('Page updated.');
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Re-prompt failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAndEdit = async () => {
    if (!contentJson || !pageName.trim()) {
      showError('Enter a page name.');
      return;
    }
    setSaving(true);
    try {
      const { page } = await api.pages.create({
        name: pageName.trim(),
        slug: pageName
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^a-z0-9-]/g, ''),
        contentJson,
      });
      showSuccess('Page created!');
      navigate(`/pages/${page.id}/edit`);
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Failed to create page');
    } finally {
      setSaving(false);
    }
  };

  if (!canEdit) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">You need edit permissions to use the AI builder.</p>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <div className="w-[420px] shrink-0 border-r flex flex-col bg-muted/30">
        <div className="p-4 border-b flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate('/pages')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="font-semibold">AI Page Builder</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!hasApiKey && (
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="pt-4">
                <p className="text-sm">
                  Add your Anthropic API key in{' '}
                  <button
                    type="button"
                    className="underline"
                    onClick={() => navigate('/settings')}
                  >
                    Settings
                  </button>{' '}
                  to use AI generation.
                </p>
              </CardContent>
            </Card>
          )}

          <div>
            <label className="text-sm font-medium block mb-2">Add inspiration</label>
            <div className="flex gap-2">
              <Input
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Paste URL..."
                onKeyDown={(e) => e.key === 'Enter' && handleFetchUrl()}
              />
              <Button
                onClick={handleFetchUrl}
                disabled={fetchingUrl || !urlInput.trim()}
              >
                {fetchingUrl ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 className="h-4 w-4" />}
              </Button>
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <Button type="button" variant="outline" asChild>
                  <span>
                    <ImagePlus className="h-4 w-4" />
                  </span>
                </Button>
              </label>
            </div>
          </div>

          {inspirations.length > 0 && (
            <div>
              <label className="text-sm font-medium block mb-2">
                Inspirations ({inspirations.length})
              </label>
              <div className="space-y-2">
                {inspirations.map((insp, idx) => (
                  <Card key={insp.id} className="overflow-hidden">
                    <div className="relative">
                      {(insp.screenshotBase64 || insp.imageBase64) && (
                        <img
                          src={`data:image/png;base64,${insp.screenshotBase64 ?? insp.imageBase64}`}
                          alt=""
                          className="w-full h-24 object-cover"
                        />
                      )}
                      <span className="absolute top-1 left-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                        #{idx + 1}
                      </span>
                      <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-1 right-1 h-6 w-6"
                        onClick={() => removeInspiration(insp.id)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    <CardContent className="p-2">
                      {insp.url && (
                        <p className="text-xs text-muted-foreground truncate mb-1">
                          {insp.url}
                        </p>
                      )}
                      <Input
                        placeholder="What do you like about this?"
                        value={insp.annotation ?? ''}
                        onChange={(e) => updateAnnotation(insp.id, e.target.value)}
                        className="text-sm h-8"
                      />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium block mb-2">Describe your page</label>
            <textarea
              value={goalDescription}
              onChange={(e) => setGoalDescription(e.target.value)}
              placeholder="e.g. Landing page for our AI analytics product. Target VP-level marketers. Hero from #1, colors from #2. Clean, enterprise tone."
              className="w-full min-h-[80px] rounded-md border px-3 py-2 text-sm"
              rows={4}
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={loading || inspirations.length === 0 || !goalDescription.trim() || !hasApiKey}
            className="w-full"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate page
              </>
            )}
          </Button>

          {contentJson && (
            <>
              <div>
                <label className="text-sm font-medium block mb-2">Re-prompt</label>
                <div className="flex gap-2">
                  <Input
                    value={repromptText}
                    onChange={(e) => setRepromptText(e.target.value)}
                    placeholder="e.g. Make the headline bigger"
                    onKeyDown={(e) => e.key === 'Enter' && handleReprompt()}
                  />
                  <Button
                    onClick={handleReprompt}
                    disabled={loading || !repromptText.trim()}
                  >
                    Apply
                  </Button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Save & edit</label>
                <div className="flex gap-2">
                  <Input
                    value={pageName}
                    onChange={(e) => setPageName(e.target.value)}
                    placeholder="Page name"
                  />
                  <Button onClick={handleSaveAndEdit} disabled={saving || !pageName.trim()}>
                    {saving ? 'Saving...' : 'Open in editor'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="border-b px-4 py-2 flex items-center gap-2">
          <ExternalLink className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Live preview</span>
        </div>
        <div className="flex-1 overflow-auto bg-muted/20 p-4">
          {contentJson ? (
            <PreviewFrame contentJson={contentJson} />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Add inspirations, describe your goal, and generate to see the preview.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PreviewFrame({ contentJson }: { contentJson: object }) {
  const [html, setHtml] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.serve
      .previewDraft(contentJson)
      .then((h) => {
        if (!cancelled) setHtml(h);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Preview failed');
      });
    return () => {
      cancelled = true;
    };
  }, [contentJson]);

  if (error) return <p className="text-destructive">{error}</p>;
  if (!html) return <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>;

  return (
    <iframe
      srcDoc={html}
      title="Preview"
      className="w-full min-h-[600px] border rounded-lg bg-white shadow"
      sandbox="allow-same-origin"
    />
  );
}
