import { Box, Stack, Typography } from '@mui/material'

export const MessageScreen = ({ title, subtitle, bgImage, QRcode, showtitle}) => (
  <Box
    sx={{
      position: 'relative',
      zIndex: 1,
      minHeight: '100vh',
      color: '#fff',
      backgroundImage: bgImage ? `url(${bgImage})` : 'none',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      px: 4,
    }}
  >
    <Stack spacing={3} sx={{ alignItems: 'center' }}>
      <Typography variant="h3" sx={{ fontWeight: 500, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
        {title}
      </Typography>
      {showtitle && (
        <Box
          component="img"
          src={showtitle}
          alt="Intelligence not Included"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: 600,
          }}
        />
      )}
      {QRcode && (
        <Box
          component="img"
          src={QRcode}
          alt="QR code"
          sx={{
            display: 'flex',
            justifyContent: 'center',
            width: 350,
            height: 350,
          }}
        />
      )}
      {subtitle && (
        <Typography variant="h4" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 400 }}>
          {subtitle}
        </Typography>
      )}
    </Stack>
  </Box>
)
