import { Form, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import {
  FormControl,
  Input,
  Button,
  Text,
  Box,
  Flex,
  Heading,
  Stack,
  FormErrorMessage
} from '@chakra-ui/react';
import { theme } from '../theme.js';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../util';
import { useUser } from '../context/UserContext.jsx';

export default function SignUp() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting }
  } = useForm();

  const { updateUser } = useUser();

  const navigate = useNavigate();

  const doSubmit = async values => {
    try {
      // Corresponding auth/signup route in Express
      const res = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(values)
      });
      const data = await res.json();
      if (res.status === 200) {
        toast.success('Sign Up Successful. You are now logged in.');
        updateUser(data);
        navigate('/profile');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Something went wrong');
    }
  };

  return (
    <Box p='3' maxW='lg' mx='auto'>
      <Heading 
        as='h1'
        textAlign='center'
        fontSize='3xl'
        fontWeight='semibold'
        my='7'
        color={theme.headingText}
        >
        Create an Account
      </Heading>
      <form onSubmit={handleSubmit(doSubmit)}>
        <Stack gap='4' bg={theme.contentBg} p={2} borderRadius='md'>
          <FormControl isInvalid={errors.username}>
            <Input 
              id='username'
              type='text'
              placeholder='Username'
              {...register('username', { required: 'Username is required' })}
              bg='gray.50'
              minLength={3}
              maxLength={30}
            />
            <FormErrorMessage>
              {errors.username && errors.username.message}
            </FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors.email}>
            <Input 
              id='email'
              type='email'
              placeholder='Email'
              {...register('email', { required: 'Email is required' })}
              bg='gray.50'
              maxLength={254}
            />
            <FormErrorMessage>
              {errors.email && errors.email.message}
            </FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors.password}>
            <Input 
              id='password'
              type='password'
              placeholder='Password'
              {...register('password', { required: 'Password is required' })}
              bg='gray.50'
              minLength={6}
              maxLength={128}
            />
            <FormErrorMessage>
              {errors.password && errors.password.message}
            </FormErrorMessage>
          </FormControl>
          <Button
            type='submit'
            isLoading={isSubmitting}
            colorScheme='teal'
            textTransform='uppercase'
          >
            Sign Up
          </Button>
        </Stack>
      </form>
      <Flex gap='2' mt='5' justify='center'>
        <Text color={theme.contentText}>Have an account?</Text>
        <Link to={'/signin'}>
          <Text as='span' color={theme.buttonText} fontWeight='semibold'>
            Sign In
          </Text>
        </Link>
      </Flex>
    </Box>
  )
}
