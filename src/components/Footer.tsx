import {
  Anchor,
  AppShell,
  Box,
  Flex,
  Group,
  Stack,
  Text,
  SimpleGrid,
} from '@mantine/core'
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTwitter,
} from '@tabler/icons-react'

const footerSections = [
  {
    title: 'Services',
    links: [
      { label: 'Email Marketing', href: '#' },
      { label: 'Campaigns', href: '#' },
      { label: 'Branding', href: '#' },
    ],
  },
  {
    title: 'Furniture',
    links: [
      { label: 'Beds', href: '#' },
      { label: 'Chair', href: '#' },
      { label: 'All', href: '#' },
    ],
  },
  {
    title: 'Follow Us',
    links: [
      { label: 'Facebook', href: '#', icon: <IconBrandFacebook size={16} /> },
      { label: 'Twitter', href: '#', icon: <IconBrandTwitter size={16} /> },
      { label: 'Instagram', href: '#', icon: <IconBrandInstagram size={16} /> },
    ],
  },
]

const FooterLinksSection = () => (
  <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={{ base: 'xl', sm: 80 }}>
    {footerSections.map((section) => (
      <Stack key={section.title} gap={6}>
        <Text fw={600} c="orange">
          {section.title}
        </Text>
        {section.links.map((link) =>
          link.icon ? (
            <Group key={link.label} gap={8}>
              {link.icon}
              <Anchor c="dark" size="sm" underline="never" href={link.href}>
                {link.label}
              </Anchor>
            </Group>
          ) : (
            <Anchor
              key={link.label}
              c="dark"
              size="sm"
              underline="never"
              href={link.href}
            >
              {link.label}
            </Anchor>
          )
        )}
      </Stack>
    ))}
  </SimpleGrid>
)

const Footer = () => (
  <AppShell.Footer
    bg="gray.0"
    withBorder={false}
    px={{ base: 'md', md: 'calc(var(--mantine-spacing-xl) * 6)' }}
    pt="calc(var(--mantine-spacing-xl) * 3)"
    pb="calc(var(--mantine-spacing-md) * 3)"
    pos="static"
  >
    <Flex
      direction={{ base: 'column', md: 'row' }}
      justify="space-between"
      align={{ base: 'flex-start', md: 'flex-start' }}
      gap={{ base: 'xl', md: 100 }}
      mb="calc(var(--mantine-spacing-xl) * 3)"
    >
      <Box maw={280}>
        <Stack gap="xs">
          <Text fw={700} fz="h3">
            Panto
          </Text>
          <Text size="sm" color="dimmed">
            The advantage of hiring a workspace with us is that gives you
            comfortable service and all-around facilities.
          </Text>
        </Stack>
      </Box>
      <FooterLinksSection />
    </Flex>
    <Group justify="space-between" wrap="wrap">
      <Text fz="xs" c="dimmed" fw={500}>
        Copyright © 2021
      </Text>
      <Group gap="md">
        <Anchor size="sm" c="dark" underline="never" href="#">
          Terms & Conditions
        </Anchor>
        <Anchor size="sm" c="dark" underline="never" href="#">
          Privacy Policy
        </Anchor>
      </Group>
    </Group>
  </AppShell.Footer>
)

export default Footer
