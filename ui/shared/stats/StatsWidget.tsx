import { Box, Flex, Text, chakra } from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import React from 'react';

import type { Route } from 'nextjs-routes';
import { route } from 'nextjs-routes';

import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { Hint } from 'toolkit/components/Hint/Hint';
import { TruncatedText } from 'toolkit/components/truncation/TruncatedText';
import IconSvg, { type IconName } from 'ui/shared/IconSvg';

export type Props = {
  className?: string;
  label: string;
  value: string | React.ReactNode;
  valuePrefix?: string;
  valuePostfix?: string;
  hint?: string | React.ReactNode;
  isLoading?: boolean;
  diff?: string | number;
  diffFormatted?: string;
  diffPeriod?: '24h';
  period?: '1h' | '24h' | '30min';
  href?: Route;
  icon?: IconName;
  isFallback?: boolean;
};

const cardIn = keyframes`
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const Container = ({ href, children, className }: { href?: Route; children: React.JSX.Element; className?: string }) => {
  if (href) {
    return (
      <Link href={ route(href) } variant="plain" className={ className }>
        { children }
      </Link>
    );
  }

  return children;
};

const StatsWidget = ({
  className,
  icon,
  label,
  value,
  valuePrefix,
  valuePostfix,
  isLoading,
  hint,
  diff,
  diffPeriod = '24h',
  diffFormatted,
  period,
  href,
  isFallback,
}: Props) => {
  return (
    <Container href={ !isLoading ? href : undefined } className={ href ? className : undefined }>
      <Flex
        className={ href ? undefined : className }
        alignItems="center"
        bg={{
          _light: 'rgba(255,255,255,0.92)',
          _dark: 'rgba(15,23,42,0.84)',
        }}
        p={ 4 }
        borderRadius="lg"
        border="1px solid"
        borderColor={{ _light: 'blackAlpha.100', _dark: 'whiteAlpha.200' }}
        boxShadow={{
          _light: '0 14px 40px -30px rgba(8, 47, 73, 0.46), 0 1px 0 rgba(255,255,255,0.9) inset',
          _dark: '0 14px 40px -30px rgba(0, 0, 0, 0.76), 0 1px 0 rgba(255,255,255,0.08) inset',
        }}
        justifyContent="space-between"
        columnGap={ 3 }
        w="100%"
        h="100%"
        minH="92px"
        overflow="hidden"
        position="relative"
        transition="transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease"
        _before={{
          content: '""',
          position: 'absolute',
          insetX: 0,
          top: 0,
          h: '3px',
          bgGradient: 'linear(to-r, teal.400, cyan.300, amber.300)',
        }}
        _after={{
          content: '""',
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          w: '1px',
          bg: { _light: 'whiteAlpha.700', _dark: 'whiteAlpha.200' },
          pointerEvents: 'none',
        }}
        _hover={ !isLoading ? {
          transform: 'translateY(-4px)',
          borderColor: { _light: 'teal.200', _dark: 'cyan.700' },
          boxShadow: {
            _light: '0 24px 60px -28px rgba(20, 184, 166, 0.7), 0 1px 0 rgba(255,255,255,0.9) inset',
            _dark: '0 24px 60px -30px rgba(6, 182, 212, 0.32), 0 1px 0 rgba(255,255,255,0.1) inset',
          },
        } : undefined }
        css={{ animation: `${ cardIn } 0.55s ease-out both` }}
      >
        { icon && (
          <IconSvg
            name={ icon }
            p={ 2.5 }
            boxSize={{ base: '38px', lg: '44px' }}
            borderRadius="md"
            bg={{ _light: 'teal.50', _dark: 'whiteAlpha.100' }}
            color={{ _light: 'teal.600', _dark: 'cyan.200' }}
            boxShadow="none"
            display="block"
            flexShrink={ 0 }
            opacity={ isFallback && !isLoading ? 'control.disabled' : 1 }
          />
        ) }
        <Box
          w={{
            base: `calc(100% - ${ icon ? '46px' : '0px' } - ${ hint ? '24px' : '0px' })`,
            lg: `calc(100% - ${ icon ? '48px' : '0px' } - ${ hint ? '24px' : '0px' })`,
          }}
        >
          <Skeleton
            loading={ false }
            color="text.secondary"
            textStyle="xs"
            fontWeight={ 700 }
            w="fit-content"
          >
            <h2>{ label }</h2>
          </Skeleton>
          <Skeleton
            loading={ isLoading }
            display="flex"
            alignItems="baseline"
            color="text.primary"
            fontWeight={ 800 }
            textStyle="heading.md"
            opacity={ isFallback && !isLoading ? 'control.disabled' : 1 }
            mt={ 1 }
          >
            { valuePrefix && <chakra.span whiteSpace="pre">{ valuePrefix }</chakra.span> }
            { typeof value === 'string' ? (
              <TruncatedText text={ value } loading={ isLoading }/>
            ) : (
              value
            ) }
            { valuePostfix && <chakra.span whiteSpace="pre">{ valuePostfix }</chakra.span> }
            { diff && Number(diff) > 0 && (
              <>
                <Text ml={ 2 } mr={ 1 } color="green.500">
                  +{ diffFormatted || Number(diff).toLocaleString() }
                </Text>
                <Text color="text.secondary" textStyle="sm">({ diffPeriod })</Text>
              </>
            ) }
            { period && <Text color="text.secondary" textStyle="xs" fontWeight={ 400 } ml={ 1 }>({ period })</Text> }
          </Skeleton>
        </Box>
        { typeof hint === 'string' ? (
          <Skeleton loading={ isLoading } alignSelf="center" borderRadius="base" flexShrink={ 0 }>
            <Hint label={ hint } boxSize={ 5 } color="icon.secondary"/>
          </Skeleton>
        ) : hint }
      </Flex>
    </Container>
  );
};

export default chakra(StatsWidget);
