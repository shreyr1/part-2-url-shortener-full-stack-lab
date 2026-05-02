const Url = require('../models/Url');

function generateShortId() {
  return Math.random().toString(36).substring(2, 8);
}

exports.createShortUrl = async (req, res) => {
  try {
    const { longUrl } = req.body;
    if (!longUrl) return res.status(400).json({ error: 'longUrl is required' });

    let shortId = generateShortId();
    let existing = await Url.findOne({ shortId });
    while (existing) {
      shortId = generateShortId();
      existing = await Url.findOne({ shortId });
    }

    const url = new Url({ longUrl, shortId });
    await url.save();

    res.status(201).json(url);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.redirectToLongUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });

    if (url) {
      url.accessCount++;
      await url.save();
      return res.redirect(url.longUrl);
    } else {
      return res.status(404).json({ error: 'URL not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    const { longUrl, accessCount } = req.body;

    console.log('PATCH Request for ID:', shortId);
    console.log('Body received:', req.body);

    const url = await Url.findOne({ shortId });
    if (!url) return res.status(404).json({ error: 'URL not found' });

    if (longUrl !== undefined) url.longUrl = longUrl;
    if (accessCount !== undefined) url.accessCount = accessCount;

    await url.save();
    res.json(url);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
