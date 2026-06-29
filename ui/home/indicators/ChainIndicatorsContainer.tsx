import { Flex } from '@chakra-ui/react';
import { keyframes } from '@emotion/react';
import React from 'react';

interface Props {
  children: React.ReactNode;
}

const panelIn = keyframes`
  from { opacity: 0; transform: translate3d(0, 12px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
`;

const ChainIndicatorsContainer = ({ children }: Props) => {
  return (
    <Flex
      px={{ base: 4, lg: 5 }}
      py={{ base: 4, lg: 5 }}
      borderRadius="lg"
      bg={{
        _light: 'rgba(255,255,255,0.92)',
        _dark: 'rgba(15,23,42,0.84)',
      }}
      border="1px solid"
      borderColor={{ _light: 'blackAlpha.100', _dark: 'whiteAlpha.200' }}
      boxShadow={{
        _light: '0 14px 40px -30px rgba(120, 53, 15, 0.32)',
        _dark: '0 14px 40px -30px rgba(0, 0, 0, 0.72)',
      }}
      columnGap={{ base: 3, lg: 4 }}
      rowGap={ 0 }
      flexBasis="42%"
      flexGrow={ 1 }
      alignItems="stretch"
      overflow="hidden"
      position="relative"
      css={{ animation: `${ panelIn } 0.65s ease-out 0.08s both` }}
    >
      { children }
    </Flex>
  );
};

export default React.memo(ChainIndicatorsContainer);
