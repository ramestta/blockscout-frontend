// we use custom heading size for hero banner
// eslint-disable-next-line no-restricted-imports
import { Box, Flex, Heading, HStack, SimpleGrid, Text, chakra } from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import React from 'react';

import config from 'configs/app';
import RewardsButton from 'ui/rewards/RewardsButton';
import SearchBar from 'ui/snippets/searchBar/SearchBarDesktop';
import SearchBarMobile from 'ui/snippets/searchBar/SearchBarMobile';
import UserProfileDesktop from 'ui/snippets/user/UserProfileDesktop';

export const BACKGROUND_DEFAULT =
  'linear-gradient(135deg, #071a16 0%, #102a27 46%, #241b10 100%)';
const TEXT_COLOR_DEFAULT = '#ffffff';
const BORDER_DEFAULT = '1px solid rgba(255, 255, 255, 0.12)';

const fadeUp = keyframes`
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const lineFlow = keyframes`
  from { transform: translateX(-35%); }
  to   { transform: translateX(135%); }
`;

const pulseDot = keyframes`
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(20, 184, 166, 0.45); }
  50%      { transform: scale(1.12); box-shadow: 0 0 0 8px rgba(20, 184, 166, 0); }
`;

const meter = keyframes`
  0%, 100% { transform: scaleY(0.55); opacity: 0.62; }
  50%      { transform: scaleY(1); opacity: 1; }
`;

const HeroBanner = () => {
  const background = {
    _light:
      config.UI.homepage.heroBanner?.background?.[0] ||
      BACKGROUND_DEFAULT,
    _dark:
      config.UI.homepage.heroBanner?.background?.[1] ||
      'linear-gradient(135deg, #071a16 0%, #102a27 46%, #241b10 100%)',
  };

  const textColor = {
    _light:
      config.UI.homepage.heroBanner?.text_color?.[0] ||
      TEXT_COLOR_DEFAULT,
    _dark:
      config.UI.homepage.heroBanner?.text_color?.[1] ||
      '#ffffff',
  };

  const border = {
    _light:
      config.UI.homepage.heroBanner?.border?.[0] || BORDER_DEFAULT,
    _dark:
      config.UI.homepage.heroBanner?.border?.[1] || '1px solid rgba(255, 255, 255, 0.12)',
  };

  return (
    <Flex
      w="100%"
      maxW={{ base: 'calc(100% + 32px)', md: '100%' }}
      mx={{ base: -4, md: 0 }}
      background={ background }
      border={ border }
      borderRadius={{ base: 0, md: '8px' }}
      p={{ base: 5, md: 7, xl: 9 }}
      columnGap={ 10 }
      rowGap={ 7 }
      alignItems="center"
      direction={{ base: 'column', xl: 'row' }}
      position="relative"
      overflow="hidden"
      boxShadow={{
        _light: '0 28px 80px -44px rgba(16, 42, 39, 0.72), 0 1px 0 rgba(255,255,255,0.14) inset',
        _dark: '0 22px 60px -38px rgba(0, 0, 0, 0.8), 0 1px 0 rgba(255,255,255,0.08) inset',
      }}
    >
      <Box
        pointerEvents="none"
        position="absolute"
        insetX={ 0 }
        top={ 0 }
        h="3px"
        bgGradient="linear(to-r, amber.300, teal.300, cyan.200, amber.300)"
      />
      <Box
        pointerEvents="none"
        position="absolute"
        top={ 0 }
        left={ 0 }
        bottom={ 0 }
        w="42%"
        bgGradient="linear(to-r, transparent, rgba(255,255,255,0.16), transparent)"
        opacity={ 0.52 }
        css={{ animation: `${ lineFlow } 9s ease-in-out infinite` }}
      />
      <Box
        pointerEvents="none"
        position="absolute"
        inset={ 0 }
        opacity={ 0.24 }
        backgroundImage="linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.10) 1px, transparent 1px)"
        backgroundSize="48px 48px"
        maskImage="linear-gradient(135deg, black 0%, transparent 76%)"
      />
      <Box pointerEvents="none" position="absolute" inset={ 0 } opacity={ 0.18 } backgroundImage="linear-gradient(120deg, transparent 0 42%, rgba(251,191,36,0.34) 42% 43%, transparent 43% 100%)"/>

      <Box position="relative" zIndex={ 1 } w="100%" minW={ 0 } flexGrow={ 1 }>
        <Flex mb={{ base: 3, lg: 5 }} justifyContent="space-between" alignItems="flex-start" columnGap={ 3 }>
          <Box maxW="760px" minW={ 0 }>
            <HStack spacing={ 2 } mb={{ base: 2.5, md: 3 }} css={{ animation: `${ fadeUp } 0.5s ease-out both` }}>
              <Box w="8px" h="8px" borderRadius="full" bg="teal.300" css={{ animation: `${ pulseDot } 2.4s ease-in-out infinite` }}/>
              <Text color={ textColor } opacity={ 0.78 } fontSize="12px" fontWeight={ 900 } letterSpacing="0" textTransform="uppercase">
                Live { config.chain.shortName || config.chain.name } Explorer
              </Text>
            </HStack>

            <Heading
              as="h1"
              fontSize={{ base: '44px', md: '56px', lg: '68px', xl: '76px' }}
              lineHeight={{ base: '50px', md: '64px', lg: '74px', xl: '82px' }}
              fontWeight={ 900 }
              letterSpacing="0"
              color={ textColor }
              css={{ animation: `${ fadeUp } 0.58s ease-out 0.04s both` }}
            >
              Rama<chakra.span color="teal.200">scan</chakra.span>
            </Heading>
          </Box>

          { config.UI.navigation.layout === 'vertical' && (
            <Box display={{ base: 'none', lg: 'flex' }} gap={ 2 } flexShrink={ 0 }>
              { config.features.rewards.isEnabled && <RewardsButton variant="hero"/> }
              <UserProfileDesktop buttonVariant="hero"/>
            </Box>
          ) }
        </Flex>

        <HStack spacing={ 2 } mt={{ base: 3, md: 4 }} mb={{ base: 4, lg: 6 }} flexWrap="wrap" rowGap={ 2 }>
          <Badge label="Chain" value={ config.chain.id || '1370' } delay={ 0.12 }/>
          <Badge label="Asset" value={ config.chain.currency.symbol || 'RAMA' } delay={ 0.18 }/>
          <Badge label="VM" value="EVM" delay={ 0.24 }/>
          { config.chain.rpcUrls?.[0] && <Badge display={{ base: 'none', md: 'flex' }} label="RPC" value={ config.chain.rpcUrls[0].replace(/^https?:\/\//, '') } delay={ 0.3 }/> }
        </HStack>

        <Box
          display={{ base: 'flex', lg: 'none' }}
          w="100%"
          maxW="100%"
          css={{ animation: `${ fadeUp } 0.66s ease-out 0.18s both` }}
          sx={{
            '& form': { borderRadius: '8px', background: 'rgba(255,255,255,0.98)' },
            '& input': { minH: '56px', borderRadius: '8px', boxShadow: '0 22px 42px -28px rgba(0,0,0,0.72)', fontWeight: 700 },
          }}
        >
          <SearchBarMobile isHeroBanner/>
        </Box>
        <Box
          display={{ base: 'none', lg: 'flex' }}
          w="100%"
          maxW="760px"
          css={{ animation: `${ fadeUp } 0.66s ease-out 0.18s both` }}
          sx={{
            '& form': { borderRadius: '8px', background: 'rgba(255,255,255,0.98)' },
            '& input': { minH: '58px', borderRadius: '8px', boxShadow: '0 22px 42px -28px rgba(0,0,0,0.72)', fontWeight: 700 },
          }}
        >
          <SearchBar isHeroBanner/>
        </Box>

        <HStack
          spacing={ 2 }
          mt={ 3 }
          flexWrap="wrap"
          display={{ base: 'flex', md: 'none' }}
          css={{ animation: `${ fadeUp } 0.66s ease-out 0.24s both` }}
        >
          <Shortcut href="/blocks" label="Blocks"/>
          <Shortcut href="/txs" label="Txns"/>
          <Shortcut href="/tokens" label="Tokens"/>
          <Shortcut href="/verified-contracts" label="Contracts"/>
        </HStack>
      </Box>

      <NetworkConsole/>
    </Flex>
  );
};

type BadgeProps = {
  label: string;
  value: string | number;
  delay?: number;
  display?: React.ComponentProps<typeof HStack>['display'];
};

const Badge = ({ label, value, delay = 0, display = 'flex' }: BadgeProps) => (
  <HStack
    display={ display }
    spacing={ 1.5 }
    px={ 3 }
    py={ 1.5 }
    borderRadius="md"
    bg="whiteAlpha.100"
    border="1px solid"
    borderColor="whiteAlpha.200"
    color="white"
    fontSize="xs"
    fontWeight={ 600 }
    transition="transform 0.2s ease, border-color 0.2s ease, background 0.2s ease"
    _hover={{ transform: 'translateY(-2px)', borderColor: 'teal.200', bg: 'whiteAlpha.200' }}
    css={{ animation: `${ fadeUp } 0.48s ease-out ${ delay }s both` }}
  >
    <Box opacity={ 0.62 }>{ label }</Box>
    <Box fontWeight={ 800 }>{ value }</Box>
  </HStack>
);

const Shortcut = ({ href, label }: { href: string; label: string }) => (
  <chakra.a
    href={ href }
    px={ 3 }
    py={ 1.5 }
    borderRadius="full"
    bg="whiteAlpha.100"
    border="1px solid"
    borderColor="whiteAlpha.200"
    color="white"
    fontSize="12px"
    fontWeight={ 800 }
    lineHeight="16px"
    boxShadow="none"
    _hover={{ textDecoration: 'none', borderColor: 'teal.200', bg: 'whiteAlpha.200', transform: 'translateY(-1px)' }}
    transition="transform 0.18s ease, border-color 0.18s ease"
  >
    { label }
  </chakra.a>
);

const NetworkConsole = () => (
  <Box
    display={{ base: 'none', xl: 'block' }}
    position="relative"
    zIndex={ 1 }
    w="330px"
    flexShrink={ 0 }
    p={ 4 }
    borderRadius="lg"
    bg="whiteAlpha.100"
    border="1px solid"
    borderColor="whiteAlpha.200"
    boxShadow="0 18px 50px -34px rgba(0, 0, 0, 0.85)"
    backdropFilter="blur(14px)"
    css={{ animation: `${ fadeUp } 0.62s ease-out 0.22s both` }}
  >
    <Flex alignItems="center" justifyContent="space-between" mb={ 4 }>
      <HStack spacing={ 3 } minW={ 0 }>
        <Box
          as="img"
          src="/assets/configs/network_icon.svg"
          alt=""
          w="48px"
          h="48px"
          p={ 2 }
          borderRadius="md"
          bg="white"
          flexShrink={ 0 }
        />
        <Box minW={ 0 }>
          <Text color="whiteAlpha.700" fontSize="xs" fontWeight={ 700 }>Network</Text>
          <Text color="white" fontSize="20px" lineHeight="26px" fontWeight={ 900 } noOfLines={ 1 }>
            { config.chain.name }
          </Text>
        </Box>
      </HStack>
      <HStack spacing={ 1.5 } alignItems="flex-end" h="34px">
        { [ 0, 1, 2, 3 ].map((item) => (
          <Box
            key={ item }
            w="6px"
            h="28px"
            borderRadius="full"
            bg={ item % 2 === 0 ? 'teal.400' : 'amber.300' }
            transformOrigin="bottom"
            css={{ animation: `${ meter } ${ 1.8 + item * 0.22 }s ease-in-out infinite`, animationDelay: `${ item * 0.12 }s` }}
          />
        )) }
      </HStack>
    </Flex>

    <SimpleGrid columns={ 2 } spacing={ 2.5 }>
      <ConsoleMetric label="Chain ID" value={ config.chain.id || '1370' }/>
      <ConsoleMetric label="Currency" value={ config.chain.currency.symbol || 'RAMA' }/>
      <ConsoleMetric label="VM" value="EVM"/>
      <ConsoleMetric label="Layer" value="L2"/>
    </SimpleGrid>
  </Box>
);

const ConsoleMetric = ({ label, value }: { label: string; value: string | number }) => (
  <Box p={ 3 } borderRadius="md" bg="whiteAlpha.100">
    <Text color="whiteAlpha.700" fontSize="xs" mb={ 1 }>{ label }</Text>
    <Text color="white" fontSize="sm" fontWeight={ 900 } noOfLines={ 1 }>{ value }</Text>
  </Box>
);

export default React.memo(HeroBanner);