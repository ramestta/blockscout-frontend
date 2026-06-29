import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import config from 'configs/app';
import useIsMobile from 'lib/hooks/useIsMobile';
import { HomeRpcDataContextProvider } from 'ui/home/fallbacks/rpcDataContext';
import HeroBanner from 'ui/home/HeroBanner';
import Highlights from 'ui/home/Highlights';
import ChainIndicators from 'ui/home/indicators/ChainIndicators';
import LatestArbitrumL2Batches from 'ui/home/latestBatches/LatestArbitrumL2Batches';
import LatestZkEvmL2Batches from 'ui/home/latestBatches/LatestZkEvmL2Batches';
import LatestBlocks from 'ui/home/LatestBlocks';
import Stats from 'ui/home/Stats';
import Transactions from 'ui/home/Transactions';
import AdBanner from 'ui/shared/ad/AdBanner';

const rollupFeature = config.features.rollup;

const Home = () => {
  const isMobile = useIsMobile();

  const leftWidget = (() => {
    if (rollupFeature.isEnabled && !rollupFeature.homepage.showLatestBlocks) {
      switch (rollupFeature.type) {
        case 'zkEvm':
          return <LatestZkEvmL2Batches/>;
        case 'arbitrum':
          return <LatestArbitrumL2Batches/>;
      }
    }

    return <LatestBlocks/>;
  })();

  return (
    <HomeRpcDataContextProvider>
      <Box
        as="main"
        position="relative"
        maxW="100%"
        overflowX="clip"
        pb={{ base: 8, lg: 12 }}
        bg={{ _light: '#f6f8f6', _dark: 'bg.primary' }}
        _before={{
          content: '""',
          position: 'absolute',
          insetX: 0,
          top: { base: -4, lg: -8 },
          bottom: -8,
          pointerEvents: 'none',
          opacity: { _light: 0.55, _dark: 0.16 },
          backgroundImage:
            'linear-gradient(180deg, rgba(20,184,166,0.14), transparent 42%), linear-gradient(120deg, rgba(251,191,36,0.12), transparent 38%)',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 64%)',
        }}
      >
        <HeroBanner/>
        <Flex
          flexDir={{ base: 'column', lg: 'row' }}
          columnGap={ 4 }
          rowGap={ 3 }
          mt={{ base: 3, lg: 5 }}
          position="relative"
          zIndex={ 1 }
          _empty={{ mt: 0 }}
        >
          <Stats/>
          <ChainIndicators/>
        </Flex>
        { !isMobile && config.UI.homepage.highlights && <Highlights mt={ 3 }/> }
        { isMobile && <AdBanner mt={ 6 } mx="auto" justifyContent="center" format="mobile"/> }
        <Flex mt={{ base: 5, lg: 8 }} direction={{ base: 'column', lg: 'row' }} columnGap={ 6 } rowGap={ 6 } position="relative" zIndex={ 1 }>
          { leftWidget }
          <Box flexGrow={ 1 }>
            <Transactions/>
          </Box>
        </Flex>
      </Box>
    </HomeRpcDataContextProvider>
  );
};

export default Home;
