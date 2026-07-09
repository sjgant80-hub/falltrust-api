// falltrust-api · Express HTTP wrapper around falltrust-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'falltrust', version: '1.0.0' }));

app.post('/refreshDid', async (req, res) => {
  try {
    const { refreshDid } = await import('@ai-native-solutions/falltrust-sdk');
    const out = typeof refreshDid === 'function' ? await refreshDid(req.body) : { error: 'refreshDid not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/tabTo', async (req, res) => {
  try {
    const { tabTo } = await import('@ai-native-solutions/falltrust-sdk');
    const out = typeof tabTo === 'function' ? await tabTo(req.body) : { error: 'tabTo not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/toast', async (req, res) => {
  try {
    const { toast } = await import('@ai-native-solutions/falltrust-sdk');
    const out = typeof toast === 'function' ? await toast(req.body) : { error: 'toast not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/strengthBadge', async (req, res) => {
  try {
    const { strengthBadge } = await import('@ai-native-solutions/falltrust-sdk');
    const out = typeof strengthBadge === 'function' ? await strengthBadge(req.body) : { error: 'strengthBadge not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/shortDid', async (req, res) => {
  try {
    const { shortDid } = await import('@ai-native-solutions/falltrust-sdk');
    const out = typeof shortDid === 'function' ? await shortDid(req.body) : { error: 'shortDid not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/fmtDate', async (req, res) => {
  try {
    const { fmtDate } = await import('@ai-native-solutions/falltrust-sdk');
    const out = typeof fmtDate === 'function' ? await fmtDate(req.body) : { error: 'fmtDate not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('falltrust-api listening on :' + PORT));
