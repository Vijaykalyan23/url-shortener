import { useState, useEffect } from 'react';
import { createShortUrl } from '../services/api';
import { 
  TextField, 
  Button, 
  Box, 
  Typography, 
  Paper, 
  Container,
  Grid,
  IconButton,
  Tooltip,
  Fade,
  Snackbar,
  Alert,
  Slide,
  useMediaQuery,
  useTheme,
  CircularProgress
} from '@mui/material';
import { Link } from 'react-router-dom';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LinkIcon from '@mui/icons-material/Link';

const Shortener = () => {
  const [url, setUrl] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    setShowAnimation(true);
  }, []);

  const handleShorten = async () => {
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (e) {
      setError('Please enter a valid URL (include http:// or https://)');
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      const res = await createShortUrl({ url });
      const code = res.data.shortLink.split('/').pop();
      setShortCode(code);
    } catch (err) {
      console.error('Error creating short URL:', err);
      setError('Failed to create short URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fullShortUrl = window.location.origin + '/' + shortCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullShortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Fade in={showAnimation} timeout={800}>
        <Box>
          <Box textAlign="center" mb={6}>
            <Box 
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                mb: 2,
                p: 1.5,
                bgcolor: 'rgba(74, 107, 255, 0.1)',
                borderRadius: '50%',
              }}
            >
              <LinkIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            </Box>
            <Typography 
              variant={isMobile ? 'h4' : 'h3'} 
              component="h1" 
              fontWeight={700}
              gutterBottom
              sx={{
                background: 'linear-gradient(90deg, #4a6bff 0%, #ff6b6b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              Shorten Your Links
            </Typography>
            <Typography 
              variant="subtitle1" 
              color="text.secondary"
              maxWidth="md"
              mx="auto"
              mb={4}
            >
              Create short, memorable links in seconds. Perfect for social media, emails, and more.
            </Typography>
          </Box>

          <Paper 
            elevation={2} 
            sx={{ 
              p: isMobile ? 2 : 4, 
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              mb: 6,
            }}
          >
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={9}>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Paste your long URL here..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  error={!!error}
                  helperText={error}
                  onKeyPress={(e) => e.key === 'Enter' && handleShorten()}
                  InputProps={{
                    startAdornment: (
                      <Box sx={{ color: 'text.secondary', mr: 1 }}>
                        <LinkIcon />
                      </Box>
                    ),
                    sx: {
                      borderRadius: 2,
                      bgcolor: 'background.paper',
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleShorten}
                  disabled={isLoading || !url.trim()}
                  startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <AutoAwesomeIcon />}
                  sx={{
                    height: 56,
                    borderRadius: 2,
                    fontWeight: 600,
                    textTransform: 'none',
                    fontSize: '1rem',
                    background: 'linear-gradient(90deg, #4a6bff 0%, #6c5ce7 100%)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 10px 20px -5px rgba(74, 107, 255, 0.3)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  {isLoading ? 'Shortening...' : 'Shorten URL'}
                </Button>
              </Grid>
            </Grid>

            {shortCode && (
              <Fade in={!!shortCode} timeout={1000}>
                <Box 
                  sx={{
                    mt: 4,
                    p: 3,
                    borderRadius: 2,
                    bgcolor: 'rgba(74, 107, 255, 0.03)',
                    border: '1px dashed',
                    borderColor: 'primary.light',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: 'radial-gradient(circle at 10% 20%, rgba(74, 107, 255, 0.03) 0%, transparent 50%)',
                      zIndex: 0,
                    }}
                  />
                  <Box position="relative" zIndex={1}>
                    <Typography variant="subtitle2" color="text.secondary" mb={1}>
                      Your shortened URL:
                    </Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        flexWrap: 'wrap',
                      }}
                    >
                      <Typography
                        component={Link}
                        to={`/${shortCode}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          color: 'primary.main',
                          fontWeight: 500,
                          textDecoration: 'none',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                          wordBreak: 'break-all',
                          pr: 1,
                        }}
                      >
                        {fullShortUrl}
                      </Typography>
                      <Tooltip title={copied ? 'Copied!' : 'Copy to clipboard'} arrow>
                        <IconButton
                          onClick={handleCopy}
                          size="small"
                          sx={{
                            color: 'primary.main',
                            bgcolor: 'rgba(74, 107, 255, 0.1)',
                            '&:hover': {
                              bgcolor: 'rgba(74, 107, 255, 0.2)',
                            },
                          }}
                        >
                          <ContentCopyIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <Box mt={2}>
                      <Typography variant="caption" color="text.secondary">
                        Click the link to test it or copy to share
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Fade>
            )}
          </Paper>

          <Box sx={{ mt: 8, mb: 6 }}>
            <Typography 
              variant="h4" 
              component="h2" 
              textAlign="center" 
              mb={6}
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(90deg, #4a6bff 0%, #ff6b6b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block',
                width: '100%',
              }}
            >
              Why Choose Our URL Shortener?
            </Typography>
            
            <Grid 
              container 
              spacing={4} 
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
              }}
            >
              {[
                {
                  icon: '⚡',
                  title: 'Lightning Fast',
                  description: 'Get your shortened links instantly with our high-performance service. Perfect for sharing on social media, emails, and more.'
                },
                {
                  icon: '🔒',
                  title: 'Secure & Private',
                  description: 'All links are encrypted and your data stays private. We prioritize your security and privacy above all else.'
                },
                {
                  icon: '📊',
                  title: 'Analytics Ready',
                  description: 'Track your links with our comprehensive analytics dashboard. Get insights into clicks, locations, and more.'
                }
              ].map((feature, index) => (
                <Grid 
                  item 
                  xs={12} 
                  sm={6} 
                  lg={4} 
                  key={index}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Box
                    sx={{
                      p: { xs: 3, md: 4 },
                      height: '100%',
                      borderRadius: 3,
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: (theme) => 
                          theme.palette.mode === 'light' 
                            ? '0 15px 30px -5px rgba(0, 0, 0, 0.1)' 
                            : '0 15px 30px -5px rgba(0, 0, 0, 0.3)',
                        borderColor: 'primary.light',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 60,
                        height: 60,
                        mb: 3,
                        borderRadius: '50%',
                        bgcolor: 'primary.light',
                        color: 'primary.contrastText',
                        fontSize: '2rem',
                        '&:before': {
                          content: '""',
                          position: 'absolute',
                          width: 70,
                          height: 70,
                          borderRadius: '50%',
                          bgcolor: 'primary.light',
                          opacity: 0.2,
                          zIndex: -1,
                        },
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography 
                      variant="h5" 
                      component="h3" 
                      gutterBottom 
                      fontWeight={700}
                      sx={{ 
                        mb: 2,
                        color: 'text.primary',
                      }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.secondary"
                      sx={{
                        flexGrow: 1,
                        mb: 2,
                        lineHeight: 1.7,
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </Fade>

      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        TransitionComponent={Slide}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          Link copied to clipboard!
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Shortener;
