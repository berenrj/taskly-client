import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext.jsx';
import { AvatarUploader } from '../components/AvatarUploader.jsx';
import { API_BASE_URL } from '../util.js';
import toast from 'react-hot-toast';
import {
    Box,
    Heading,
    Center,
    Image,
    Input,
    Stack,
    FormControl,
    Button,
    Link,
    Flex,
    Text,
    FormErrorMessage
} from '@chakra-ui/react';
import { theme } from '../theme.js';
import { useDisclosure } from '@chakra-ui/react';
import DeleteConfirmation from '../components/DeleteConfirmation.jsx';

export default function Profile () {
    const navigate = useNavigate();
    const { user, updateUser } = useUser();
    const { isOpen, onOpen, onClose } = useDisclosure();

    const [files, setFiles] = useState(false);

    const {
        control,
        register,
        handleSubmit,
        resetField,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            avatar: user.avatar,
            username: user.username,
            email: user.email
        }
    });

    const doSubmit = async values => {
        try {
            if (files.length > 0) {
                const newUrl = await handleFileUpload(files);
                if (newUrl) {
                    values.avatar = newUrl;
                }
            }
            const res = await fetch(`${API_BASE_URL}/users/update/${user._id}`, {
                method: 'PATCH',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(values)
            });
            const data = await res.json();
            if (res.status === 200) {
                resetField('password');
                updateUser(data);
                toast.success('Profile Updated.');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error('Profile Update Error: ', error);
        }
    };

    const handleDeleteUser = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/users/delete/${user._id}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            const data = await res.json();
            if (res.status === 200) {
                toast.success(data.message);
                updateUser(null);
                navigate('/');
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error('Delete Error: ', error);
        }
    };

    const handleSignOut = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/auth/signout`, {
                credentials: 'include'
            });
            const data = await res.json();
            toast.success(data.message);
            updateUser(null);
            navigate('/');
        } catch (error) {
            toast.error(error);
        }
    };

    const handleFileUpload = async files => {
        const formData = new FormData();
        formData.append('image', files[0]);
        try {
            const res = await fetch(`${API_BASE_URL}/image/upload`, {
                method: 'POST',
                credentials: 'include',
                body: formData
            });
            const response = await res.json();
            return response.imageUrl;
        } catch (error) {
            console.log(error);
            Throw(error);
        }
    };

    return (
        <Box p='3' maxW='lg' mx='auto'>
            <DeleteConfirmation
                alertTitle='Delete Account'
                handleClick={handleDeleteUser}
                isOpen={isOpen}
                onClose={onClose}
            />
            <Heading
                as='h1'
                fontSize='3xl'
                fontWeight='semibold'
                textAlign='center'
                my='7'
                color={theme.headingText}
            >
                Your Profile
            </Heading>
            <Box bg={theme.contentBg} p={2} borderRadius='md'>
            <form onSubmit={handleSubmit(doSubmit)}>
                <Stack gap='4'>
                    <Controller 
                        name='avatar'
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                            <AvatarUploader
                                onFieldChange={field.onChange}
                                imageUrl={field.value}
                                setFiles={setFiles}
                            />
                        )}
                    />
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
                            placeholder='New Password'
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
                        Update Profile
                    </Button>                                        
                </Stack>
            </form>
            <Stack gap='6' mt='8'>
                <Link
                    as={RouterLink}
                    to='/create-task'
                    p='2'
                    mb='2'
                    bg='green.500'
                    rounded='lg'
                    textTransform='uppercase'
                    textAlign='center'
                    textColor='white'
                    fontWeight='semibold'
                    _hover={{ bg: 'green.600' }}
                >
                    Create New Task
                </Link>
                <Flex justify='space-between' align='center' p={0}>
                    <Text
                        as='button'
                        cursor='pointer'
                        onClick={onOpen}
                        bg={theme.buttonBgNegative}
                        color={theme.buttonText}
                        p={1}
                        px='6px'
                        borderRadius='md'
                        fontWeight='semibold'
                        _hover={{ bg: 'red.500' }}
                    >
                        Delete Account
                    </Text>                                        
                    <Text
                        textAlign='center'
                        as='button'
                        cursor='pointer'
                        onClick={handleSignOut}
                        bg={theme.buttonBgNeutral}
                        color={theme.buttonText} 
                        p={1}
                        px='6px'
                        borderRadius='md'
                        fontWeight='semibold'
                        _hover={{ bg: 'blue.500' }}
                    >
                        Sign Out
                    </Text>
                    <Text textAlign='center' 
                        as='button' 
                        bg={theme.buttonBgPositive}
                        color={theme.buttonText}
                        p={1}
                        px='6px'
                        borderRadius='md'
                        fontWeight='semibold'
                        _hover={{ bg: 'teal.600' }}
                    >
                            <Link
                                as={RouterLink}
                                to='/tasks'
                                _hover={{ textDecor: 'none' }}
                            >
                                Show Tasks
                            </Link>
                    </Text>                                        
                </Flex>
            </Stack>

            </Box>
        </Box>
    );
}