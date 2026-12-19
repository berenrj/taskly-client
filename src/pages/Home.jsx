import { Link as RouterLink } from 'react-router-dom';
import productiveSvg from '/productive.svg';
import { 
  Box, 
  Heading,
  Text,
  Link,
  Flex, 
  Stack,
  Image
} from '@chakra-ui/react';
import { theme } from '../theme.js';

export default function Home() {
  return (
    <Flex
      direction={{base: 'column', md: 'row'}}
      gap={6}
      p={{ base: 10, sm: 12, md: 14 }}
      maxW='4xl'
      mx='auto'
    >
      <Stack flex='1' alignSelf='center' >
        <Heading
          as='h1'
          fontSize={{ base: '4xl', lg: '5xl' }}
          fontWeight='bold'
          color={theme.headingText}
        >
          Keep track of {' '}
          <Text as='span' color='gray.600'>
            your
          </Text>
          <br />
          tasks
        </Heading>
        <Box color={theme.contentText} pt='8'>
          Taskly allows you to create and manage your tasks efficiently, helping you get things done.
          <br />
          Create editable tasks with or without due dates, prioritise them, mark done, or delete.
        </Box>
        <Link
          as={RouterLink}
          to={'/profile'}
          fontWeight='bold'
          fontSize='lg'
          color={theme.buttonText}
        >
          Let's get started...
        </Link>
      </Stack>
      <Box flex='1' overflow='hidden' alignSelf='center'>
        <Image src={productiveSvg} width={{ base: "80%", md: "100%" }} maxWidth='400px' height='auto' alt='Productive Illustration' mx='auto' overflow='hidden' />
      </Box>
    </Flex>
  )
}
