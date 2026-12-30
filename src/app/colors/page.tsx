'use client';

import * as React from 'react';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import { COLOR_FAMILIES, type Shade } from './palette';
import { SCENES, type Scene } from './scenes';

const PLACEHOLDER_ASPECT_RATIO = '1200 / 1059';

const DEFAULT_FAMILY = COLOR_FAMILIES.find((family) => family.id === 'blues') ?? COLOR_FAMILIES[0];
const DEFAULT_SHADE = DEFAULT_FAMILY.shades[3][2];

function ScenePreview({ scene, color }: { scene: Scene; color: string }) {
  const frame = {
    position: 'relative',
    width: '100%',
    overflow: 'hidden',
    borderRadius: 3,
    isolation: 'isolate',
    boxShadow: 6,
  } as const;

  if (!scene.image) {
    return (
      <Box
        sx={{
          ...frame,
          aspectRatio: PLACEHOLDER_ASPECT_RATIO,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px dashed',
          borderColor: 'divider',
          boxShadow: 0,
        }}
      >
        <Typography color="text.secondary">{scene.label} image coming soon</Typography>
      </Box>
    );
  }

  const { src, wallMask, aspectRatio, alt } = scene.image;

  return (
    <Box sx={{ ...frame, aspectRatio }}>
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
      />
      {/* Colour layer: clipped to the wall by the mask and multiplied into the
          photo so the scene's own shadows stay visible. */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundColor: color,
          mixBlendMode: 'multiply',
          transition: 'background-color 250ms ease',
          maskImage: `url(${wallMask})`,
          maskSize: '100% 100%',
          maskRepeat: 'no-repeat',
          WebkitMaskImage: `url(${wallMask})`,
          WebkitMaskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
        }}
      />
    </Box>
  );
}

export default function Colors() {
  const theme = useTheme();
  const [sceneId, setSceneId] = React.useState<Scene['id']>(SCENES[0].id);
  const [familyId, setFamilyId] = React.useState(DEFAULT_FAMILY.id);
  const [shade, setShade] = React.useState<Shade>(DEFAULT_SHADE);

  const scene = SCENES.find((item) => item.id === sceneId) ?? SCENES[0];
  const family = COLOR_FAMILIES.find((item) => item.id === familyId) ?? DEFAULT_FAMILY;

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -20%, ${theme.getAlphaColor('primary', 0.6, 'light')}, transparent)`,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pt: { xs: 14, sm: 20 },
          pb: { xs: 8, sm: 12 },
        }}
      >
        <Stack spacing={4} useFlexGap sx={{ alignItems: 'center', width: '100%', textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h1"
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              fontSize: 'clamp(2.5rem, 8vw, 3.5rem)',
              fontWeight: 'bold',
            }}
          >
            Explore&nbsp;
            <Typography component="span" variant="h1" sx={{ fontSize: 'inherit', color: 'primary.dark' }}>
              Colours
            </Typography>
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: 'text.primary',
              fontWeight: 'medium',
              maxWidth: '600px',
            }}
          >
            Pick a colour, choose a shade, and see it on the wall
          </Typography>
        </Stack>

        <Tabs
          value={sceneId}
          onChange={(_event, value: Scene['id']) => setSceneId(value)}
          aria-label="Indoor or outdoor"
          centered
          sx={{ mb: 4 }}
        >
          {SCENES.map((item) => (
            <Tab key={item.id} value={item.id} label={item.label} sx={{ minWidth: 140, fontWeight: 'bold' }} />
          ))}
        </Tabs>

        <Box
          sx={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 7fr) minmax(0, 5fr)' },
            gap: { xs: 3, md: 4 },
            alignItems: 'start',
          }}
        >
          <Box sx={{ position: { md: 'sticky' }, top: { md: 120 } }}>
            <ScenePreview scene={scene} color={shade.hex} />
            <Stack direction="row" spacing={2} useFlexGap sx={{ alignItems: 'center', mt: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: shade.hex,
                  border: '1px solid',
                  borderColor: 'divider',
                  flexShrink: 0,
                }}
              />
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', lineHeight: 1.2 }}>
                  {shade.code}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {shade.hex.toUpperCase()}
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Stack spacing={3} useFlexGap>
            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
              <Typography variant="overline" color="text.secondary">
                Colours
              </Typography>
              <Box
                role="radiogroup"
                aria-label="Colours"
                sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(48px, 1fr))', gap: 1.25, mt: 1 }}
              >
                {COLOR_FAMILIES.map((item) => {
                  const selected = item.id === family.id;
                  return (
                    <Tooltip key={item.id} title={item.name} arrow>
                      <ButtonBase
                        role="radio"
                        aria-checked={selected}
                        aria-label={item.name}
                        onClick={() => setFamilyId(item.id)}
                        sx={{
                          aspectRatio: '1',
                          borderRadius: '50%',
                          backgroundColor: item.hex,
                          border: '1px solid',
                          borderColor: 'divider',
                          outline: selected ? '3px solid' : 'none',
                          outlineColor: 'primary.main',
                          outlineOffset: 2,
                          transition: 'transform 120ms ease',
                          '&:hover': { transform: 'scale(1.08)' },
                        }}
                      />
                    </Tooltip>
                  );
                })}
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
              <Typography variant="overline" color="text.secondary">
                Shades
              </Typography>
              <Box
                role="radiogroup"
                aria-label={`Shades of ${family.name}`}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${family.shades[0].length}, minmax(0, 1fr))`,
                  gap: 0.75,
                  mt: 1,
                }}
              >
                {family.shades.flat().map((item) => {
                  const selected = item.code === shade.code;
                  return (
                    <Tooltip key={item.code} title={item.code} arrow>
                      <ButtonBase
                        role="radio"
                        aria-checked={selected}
                        aria-label={`${item.code} ${item.hex}`}
                        onClick={() => setShade(item)}
                        sx={{
                          aspectRatio: '1',
                          borderRadius: 1.5,
                          backgroundColor: item.hex,
                          outline: selected ? '3px solid' : 'none',
                          outlineColor: 'primary.main',
                          outlineOffset: 1,
                          zIndex: selected ? 1 : 0,
                          transition: 'transform 120ms ease',
                          '&:hover': { transform: 'scale(1.08)', zIndex: 2 },
                        }}
                      />
                    </Tooltip>
                  );
                })}
              </Box>
            </Paper>

            <Typography variant="caption" color="text.secondary">
              Colours on screen are a guide only. The painted result depends on the surface, the lighting and your
              display.
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
