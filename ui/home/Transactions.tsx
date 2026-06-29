import { Box, HStack, Text } from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import React from 'react';

import config from 'configs/app';
import { layerLabels } from 'lib/rollups/utils';
import { SocketProvider } from 'lib/socket/context';
import { Heading } from 'toolkit/chakra/heading';
import AdaptiveTabs from 'toolkit/components/AdaptiveTabs/AdaptiveTabs';
import LatestOptimisticDeposits from 'ui/home/latestDeposits/LatestOptimisticDeposits';
import LatestTxs from 'ui/home/LatestTxs';
import LatestWatchlistTxs from 'ui/home/LatestWatchlistTxs';
import LatestZetaChainCCTXs from 'ui/home/latestZetaChainCCTX/LatestZetaChainCCTXs';
import FallbackRpcIcon from 'ui/shared/fallbacks/FallbackRpcIcon';
import useAuth from 'ui/snippets/auth/useIsAuth';

import { useHomeRpcDataContext } from './fallbacks/rpcDataContext';
import LatestCrossChainTxs from './latestCrossChainTxs/LatestCrossChainTxs';
import LatestArbitrumDeposits from './latestDeposits/LatestArbitrumDeposits';

const rollupFeature = config.features.rollup;
const zetachainFeature = config.features.zetachain;
const crossChainTxsFeature = config.features.crossChainTxs;

const panelIn = keyframes`
  from { opacity: 0; transform: translate3d(16px, 16px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const Transactions = () => {

  const isAuth = useAuth();
  const rpcDataContext = useHomeRpcDataContext();
  const isRpcData = rpcDataContext.isEnabled && !rpcDataContext.isLoading && !rpcDataContext.isError && rpcDataContext.subscriptions.includes('latest-txs');

  if ((rollupFeature.isEnabled && (rollupFeature.type === 'optimistic' || rollupFeature.type === 'arbitrum')) || isAuth || zetachainFeature.isEnabled) {
    const tabs = [
      zetachainFeature.isEnabled && {
        id: 'cctx',
        title: 'Cross-chain',
        component: (
          <SocketProvider url={ config.apis.zetachain?.socketEndpoint } name="zetachain">
            <LatestZetaChainCCTXs/>
          </SocketProvider>
        ),
      },
      { id: 'txn', title: zetachainFeature.isEnabled ? 'ZetaChain EVM' : 'Latest txn', component: <LatestTxs/> },
      rollupFeature.isEnabled && rollupFeature.type === 'optimistic' &&
        { id: 'deposits', title: `Deposits (${ layerLabels.parent }→${ layerLabels.current } txn)`, component: <LatestOptimisticDeposits/> },
      rollupFeature.isEnabled && rollupFeature.type === 'arbitrum' &&
        { id: 'deposits', title: `Deposits (${ layerLabels.parent }→${ layerLabels.current } txn)`, component: <LatestArbitrumDeposits/> },
      isAuth && { id: 'watchlist', title: 'Watch list', component: <LatestWatchlistTxs/> },
    ].filter(Boolean);
    return (
      <ActivityPanel>
        <ActivityHeader title="Transactions" isRpcData={ isRpcData }/>
        <AdaptiveTabs tabs={ tabs } unmountOnExit={ false } listProps={{ mb: 3 }}/>
      </ActivityPanel>
    );
  }

  if (crossChainTxsFeature.isEnabled) {
    const tabs = [
      { id: 'txs', title: 'Txns', component: <LatestTxs/> },
      { id: 'cross_chain_txs', title: 'Cross-chain txns', component: <LatestCrossChainTxs/> },
    ];

    return (
      <ActivityPanel>
        <ActivityHeader title="Latest transactions" isRpcData={ isRpcData }/>
        <AdaptiveTabs tabs={ tabs } unmountOnExit={ false } listProps={{ mb: 3 }}/>
      </ActivityPanel>
    );
  }

  return (
    <ActivityPanel>
      <ActivityHeader title="Latest transactions" isRpcData={ isRpcData }/>
      <LatestTxs/>
    </ActivityPanel>
  );
};

const ActivityPanel = ({ children }: { children: React.ReactNode }) => (
  <Box
    p={{ base: 4, lg: 5 }}
    borderRadius="lg"
    bg={{
      _light: 'rgba(255,255,255,0.92)',
      _dark: 'rgba(15,23,42,0.84)',
    }}
    border="1px solid"
    borderColor={{ _light: 'blackAlpha.100', _dark: 'whiteAlpha.200' }}
    boxShadow={{
      _light: '0 16px 48px -34px rgba(8, 47, 73, 0.48)',
      _dark: '0 16px 48px -34px rgba(0, 0, 0, 0.82)',
    }}
    position="relative"
    overflow="hidden"
    css={{ animation: `${ panelIn } 0.7s ease-out both` }}
  >
    <Box
      position="absolute"
      insetX={ 0 }
      top={ 0 }
      h="3px"
      bgGradient="linear(to-r, amber.200, teal.300, cyan.300)"
    />
    { children }
  </Box>
);

const ActivityHeader = ({ title, isRpcData }: { title: string; isRpcData: boolean }) => (
  <HStack mb={ 4 } alignItems="center" justifyContent="space-between">
    <Box>
      <Text textStyle="xs" color="text.secondary" fontWeight={ 700 } textTransform="uppercase" letterSpacing="0">Mempool stream</Text>
      <Heading level="3">{ title }</Heading>
    </Box>
    { isRpcData && <FallbackRpcIcon/> }
  </HStack>
);

export default Transactions;
