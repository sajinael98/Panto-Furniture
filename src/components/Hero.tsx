import heroImg from '@/assets/rectangle-1441.png'
import { ActionIcon, Box, Text, TextInput, Title } from '@mantine/core'
import { IconSearch } from '@tabler/icons-react'

// SearchBar Component
function SearchBar() {
  return (
    <TextInput
      mt="xl"
      placeholder="Search furniture"
      w={{ base: 280, sm: 320, md: 400 }}
      size="md"
      radius="xl"
      mx="auto"
      rightSection={
        <ActionIcon size={36} radius="xl" color="orange" variant="filled">
          <IconSearch size={18} />
        </ActionIcon>
      }
      styles={{
        input: {
          paddingRight: 50,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          color: 'white',
          fontWeight: 500,
        },
      }}
    />
  )
}

// Hero Component
const Hero = () => {
  return (
    <Box
      pos="relative"
      h={{ base: '70vh', md: '100vh' }}
      style={(theme) => ({
        marginLeft: `calc(-1 * ${theme.spacing.xl})`,
        marginRight: `calc(-1 * ${theme.spacing.xl})`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: '100px', // mobile
        [`@media (min-width: ${theme.breakpoints.md})`]: {
          paddingTop: '160px', // desktop
        },
      })}
    >
      {/* الخلفية */}
      <Box
        component="img"
        src={heroImg}
        alt="Hero"
        style={(theme) => ({
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          zIndex: 0,
          [`@media (max-width: ${theme.breakpoints.sm})`]: {
            objectPosition: 'top',
          },
        })}
      />

      {/* Overlay غامق */}
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.35)',
          zIndex: 0,
        }}
      />

      {/* Gradient أبيض تحت */}
      <Box
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '150px',
          background: 'linear-gradient(to bottom, transparent, white)',
          zIndex: 0,
        }}
      />

      {/* المحتوى */}
      <Box pos="relative" c="white" ta="center" px="md" style={{ zIndex: 1 }}>
        <Title
          order={1}
          fz={{ base: 28, sm: 36, md: 48, lg: 64 }}
          lh={{ base: 1.3, md: 1.2 }}
          fw={700}
          maw={861}
          mx="auto"
          ta="center"
          style={{ textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
        >
          Make your interior more
          <br /> minimalistic & modern
        </Title>

        <Text
          fz={{ base: 14, sm: 16, md: 18 }}
          lh={1.4}
          c="dimmed"
          ta="center"
          maw={606}
          mx="auto"
          mt="md"
          style={{ textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}
        >
          Turn your room with Panto into a lot more minimalist <br /> and modern
          with ease and speed
        </Text>

        <SearchBar />
      </Box>
    </Box>
  )
}

export default Hero
