import { Box, Flex, HStack, Text } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import React from 'react';

import config from 'configs/app';
import { useIsSticky } from 'toolkit/hooks/useIsSticky';
import RewardsButton from 'ui/rewards/RewardsButton';
import UserProfileAuth0 from 'ui/snippets/user/profile/auth0/UserProfileMobile';
import UserWalletMobile from 'ui/snippets/user/wallet/UserWalletMobile';

import RollupStageBadge from '../navigation/RollupStageBadge';
import TestnetBadge from '../navigation/TestnetBadge';
import SearchBarMobile from '../searchBar/SearchBarMobile';
import Burger from './Burger';

const UserProfileDynamic = dynamic(() => import('ui/snippets/user/profile/dynamic/UserProfile'), { ssr: false });

type Props = {
  hideSearchButton?: boolean;
  onGoToSearchResults?: (searchTerm: string) => void;
};

const HeaderMobile = ({ hideSearchButton, onGoToSearchResults }: Props) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isSticky = useIsSticky(ref, 5);

  const userProfile = (() => {
    const accountFeature = config.features.account;
    if (accountFeature.isEnabled) {
      switch (accountFeature.authProvider) {
        case 'auth0':
          return <UserProfileAuth0/>;
        case 'dynamic':
          return <UserProfileDynamic/>;
        default:
          return null;
      }
    }
    if (config.features.blockchainInteraction.isEnabled) {
      return <UserWalletMobile/>;
    }
  })();

  return (
    <Box
      ref={ ref }
      bg={{ _light: 'rgba(255,255,255,0.92)', _dark: 'rgba(15,23,42,0.92)' }}
      display={{ base: 'block', lg: 'none' }}
      position="sticky"
      top="-1px"
      left={ 0 }
      zIndex="sticky2"
      pt="1px"
      height="58px"
    >
      <Flex
        as="header"
        paddingX={ 3 }
        paddingY={ 2 }
        bg={{ _light: 'rgba(255,255,255,0.92)', _dark: 'rgba(15,23,42,0.92)' }}
        backdropFilter="blur(18px)"
        width="100%"
        alignItems="center"
        minH="58px"
        borderBottom="1px solid"
        borderColor={{ _light: 'blackAlpha.100', _dark: 'whiteAlpha.100' }}
        transitionProperty="box-shadow"
        transitionDuration="slow"
        boxShadow={ isSticky ? 'md' : 'none' }
      >
        <Burger/>
        <Flex alignItems="center" flexGrow={ 1 } minW={ 0 } mx={ 2.5 }>
          <HStack as="a" href="/" spacing={ 2 } minW={ 0 } aria-label="Ramascan home">
            <Flex
              aria-hidden="true"
              w="32px"
              h="32px"
              borderRadius="8px"
              bg="linear-gradient(135deg, #0f766e 0%, #0f172a 100%)"
              border="1px solid"
              borderColor="whiteAlpha.700"
              boxShadow={{ _light: '0 10px 24px -18px rgba(15,23,42,0.6)', _dark: 'none' }}
              alignItems="center"
              justifyContent="center"
              flexShrink={ 0 }
            >
              <Text color="white" fontSize="16px" lineHeight="16px" fontWeight={ 900 }>R</Text>
            </Flex>
            <Text
              color="text.primary"
              fontSize="17px"
              lineHeight="20px"
              fontWeight={ 900 }
              noOfLines={ 1 }
            >
              Ramascan
            </Text>
          </HStack>
          <TestnetBadge ml={ 2 }/>
          <RollupStageBadge ml={ 2 }/>
        </Flex>
        <Flex columnGap={ 1.5 }>
          { !hideSearchButton && <SearchBarMobile onGoToSearchResults={ onGoToSearchResults }/> }
          { config.features.rewards.isEnabled && <RewardsButton/> }
          { userProfile }
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(HeaderMobile);
