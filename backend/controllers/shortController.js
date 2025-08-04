const ShortUrl = require('../models/ShortUrl');
const { nanoid } = require('nanoid');

exports.createShortUrl = async (req, res) => {
  try {
    const { url, validity = 30, shortcode } = req.body;
    const code = shortcode || nanoid(6);
    const expiryDate = new Date(Date.now() + validity * 60000);
    
    const short = await ShortUrl.create({ url, shortcode: code, expiry: expiryDate });
    res.status(201).json({
      shortLink: `http://localhost:5000/shorturls/${code}`,
      expiry: expiryDate.toISOString()
    });
  } catch (err) {
    res.status(500).json({ error: 'Shortcode already exists or invalid input.' });
  }
};

exports.getStats = async (req, res) => {
  const { shortcode } = req.params;
  const urlData = await ShortUrl.findOne({ shortcode });
  if (!urlData) return res.status(404).json({ error: 'Not found' });

  res.json({
    totalClicks: urlData.clicks.length,
    url: urlData.url,
    createdAt: urlData.createdAt,
    expiry: urlData.expiry,
    clickDetails: urlData.clicks
  });
};
