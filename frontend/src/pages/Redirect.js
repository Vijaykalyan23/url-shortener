import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStats } from '../services/api';
import { 
  Box, 
  Typography, 
  Button, 
  CircularProgress, 
  Container,
  Paper,
  Fade
} from '@mui/material';
import LinkIcon from '@mui/icons-material/Link';
import HomeIcon from '@mui/icons-material/Home';

const Redirect = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation
    const timer = setTimeout(() => setShowContent(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const redirectToOriginal = async () => {
      try {
        const response = await getStats(code);
        if (response.data && response.data.url) {
          // Small delay to show the loading state
          setTimeout(() => {
            window.location.href = response.data.url;
          }, 1500);
        } else {
          throw new Error('Invalid URL');
        }
      } catch (err) {
        console.error('Redirect error:', err);
        setError('Failed to redirect. The link may be invalid or expired.');
        setLoading(false);
      }
    };

    redirectToOriginal();
  }, [code]);

  if (loading) {
    return (
      <Fade in={showContent}>
        <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
          <Paper 
            elevation={2} 
            sx={{ 
              p: 6, 
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 80,
                height: 80,
                mb: 3,
                borderRadius: '50%',
                bgcolor: 'rgba(74, 107, 255, 0.1)',
              }}
            >
              <LinkIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            </Box>
            
            <Typography variant="h5" component="h1" gutterBottom fontWeight={600}>
              Taking you there...
            </Typography>
            
            <Typography color="text.secondary" paragraph>
              Hold tight! We're redirecting you to your destination.
            </Typography>
            
            <CircularProgress 
              size={40} 
              thickness={4}
              sx={{ 
                color: 'primary.main',
                my: 2,
                '& circle': {
                  strokeLinecap: 'round',
                },
              }} 
            />
            
            <Box sx={{ mt: 4, opacity: 0.7 }}>
              <Typography variant="caption" color="text.secondary">
                This should only take a moment
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Fade>
    );
  }

  if (error) {
    return (
      <Fade in={showContent}>
        <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
          <Paper 
            elevation={2} 
            sx={{ 
              p: 6, 
              borderRadius: 3,
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 80,
                height: 80,
                mb: 3,
                borderRadius: '50%',
                bgcolor: 'rgba(255, 86, 86, 0.1)',
              }}
            >
              <LinkIcon sx={{ fontSize: 40, color: 'error.main' }} />
            </Box>
            
            <Typography variant="h5" component="h1" gutterBottom fontWeight={600}>
              Oops! Something went wrong
            </Typography>
            
            <Typography color="text.secondary" paragraph>
              {error}
            </Typography>
            
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
              startIcon={<HomeIcon />}
              sx={{
                mt: 2,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                background: 'linear-gradient(90deg, #4a6bff 0%, #6c5ce7 100%)',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 20px -5px rgba(74, 107, 255, 0.3)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Back to Home
            </Button>
            
            <Box sx={{ mt: 4, opacity: 0.7 }}>
              <Typography variant="caption" color="text.secondary">
                Error code: {code || 'unknown'}
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Fade>
    );
  }

  return null;
};

export default Redirect;
