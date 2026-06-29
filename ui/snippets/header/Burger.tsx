import React from 'react';

import { Box, Flex } from '@chakra-ui/react';

import { DrawerBody, DrawerContent, DrawerRoot, DrawerTrigger } from 'toolkit/chakra/drawer';
import { IconButton } from 'toolkit/chakra/icon-button';
import { useDisclosure } from 'toolkit/hooks/useDisclosure';
import NavigationMobile from 'ui/snippets/navigation/mobile/NavigationMobile';
import RollupStageBadge from 'ui/snippets/navigation/RollupStageBadge';
import TestnetBadge from 'ui/snippets/navigation/TestnetBadge';
import NetworkLogo from 'ui/snippets/networkLogo/NetworkLogo';

interface Props {
  isMarketplaceAppPage?: boolean;
}

const Burger = ({ isMarketplaceAppPage }: Props) => {
  const { open, onOpen, onClose, onOpenChange } = useDisclosure();

  return (
    <DrawerRoot
      open={ open }
      onOpenChange={ onOpenChange }
      placement="start"
      lazyMount={ false }
    >
      <DrawerTrigger>
        <IconButton
          onClick={ onOpen }
          aria-label="Menu button"
          boxSize="36px"
          borderRadius="full"
          bg={{ _light: '#102a27', _dark: 'white' }}
          border="1px solid"
          borderColor={{ _light: 'blackAlpha.200', _dark: 'whiteAlpha.500' }}
          boxShadow={{ _light: '0 12px 26px -18px rgba(16,42,39,0.9)', _dark: 'none' }}
        >
          <Flex direction="column" gap="4px" alignItems="center" justifyContent="center" aria-hidden="true">
            <Box w="15px" h="2px" borderRadius="full" bg={{ _light: 'white', _dark: '#102a27' }}/>
            <Box w="15px" h="2px" borderRadius="full" bg={{ _light: 'white', _dark: '#102a27' }}/>
          </Flex>
        </IconButton>
      </DrawerTrigger>
      <DrawerContent >
        <DrawerBody display="flex" flexDirection="column" overflowX="hidden" overflowY="auto">
          <TestnetBadge alignSelf="flex-start" mb={ 2 }/>
          <RollupStageBadge alignSelf="flex-start" mb={ 2 }/>
          <NetworkLogo/>
          <NavigationMobile onNavLinkClick={ onClose } isMarketplaceAppPage={ isMarketplaceAppPage }/>
        </DrawerBody>
      </DrawerContent>
    </DrawerRoot>
  );
};

export default Burger;
