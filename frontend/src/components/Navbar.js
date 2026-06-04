import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Button, Avatar, Box,
  IconButton, Menu, MenuItem, Divider,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleClose();
    logout();
    navigate('/login');
  };

  // Get avatar initials
  const getInitials = (name) =>
    name ? name.substring(0, 2).toUpperCase() : 'U';

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Toolbar sx={{ maxWidth: 680, width: '100%', mx: 'auto', px: 2 }}>
        {/* Logo */}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: 800,
            cursor: 'pointer',
            letterSpacing: '-0.5px',
            fontSize: '1.3rem',
          }}
          onClick={() => navigate('/')}
        >
          🌐 SocialPlanet
        </Typography>

        {user ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255,255,255,0.85)', display: { xs: 'none', sm: 'block' } }}
            >
              @{user.username}
            </Typography>
            <IconButton onClick={handleMenu} size="small">
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: '#fd79a8',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  border: '2px solid rgba(255,255,255,0.4)',
                }}
                src={user.avatar || ''}
              >
                {getInitials(user.username)}
              </Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              PaperProps={{
                sx: { borderRadius: 3, mt: 1, minWidth: 180, boxShadow: '0 8px 30px rgba(0,0,0,0.15)' },
              }}
            >
              <MenuItem disabled sx={{ opacity: 1 }}>
                <Box>
                  <Typography variant="body2" fontWeight={700}>
                    @{user.username}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user.email}
                  </Typography>
                </Box>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleLogout} sx={{ color: 'error.main', fontWeight: 600 }}>
                Logout
              </MenuItem>
            </Menu>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              color="inherit"
              onClick={() => navigate('/login')}
              sx={{ fontWeight: 600 }}
            >
              Login
            </Button>
            <Button
              variant="contained"
              onClick={() => navigate('/signup')}
              sx={{ bgcolor: '#fd79a8', '&:hover': { bgcolor: '#e84393' } }}
            >
              Sign Up
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
