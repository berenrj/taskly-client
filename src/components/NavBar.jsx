// Need to give an alias to Link from react router as also using from chakra
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useUser } from '../context/UserContext';
import { API_BASE_URL } from '../util.js';
import {
    Flex,
    Box,
    Spacer,
    Link,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Image
} from '@chakra-ui/react';
import { theme } from '../theme.js';

export default function NavBar() {
    const { user, updateUser } = useUser();
    const navigate = useNavigate();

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
    }

    return (
        <Box as='nav' bg={theme.bannerBg} borderBottomWidth='1px'
            borderColor={theme.buttonBgNeutral}
        >
            <Flex
                minWidth='max-content'
                alignItems='center'
                p='12px'
                maxW='6xl'
                m='0 auto'
            >
                <Box p='2'>
                    <Link 
                        as={RouterLink}
                        bg={theme.headingText} 
                        fontSize={{ base: 'lg', md: 'xl' }} 
                        fontWeight='bold' 
                        to='/'
                        _hover={{ textDecor: 'none' }}
                    >
                        Taskly
                    </Link>
                </Box>
                <Spacer />
                <Box>
                    {user ? (
                        <Menu
                            bg={theme.buttonBgPositive}
                        >
                            <MenuButton>
                                <Image
                                    boxSize='40px'
                                    borderRadius='full'
                                    src={user.avatar}
                                    alt={user.username}
                                />
                            </MenuButton>
                            <MenuList>
                                <MenuItem as={RouterLink} to ='/profile'>
                                    Profile
                                </MenuItem>
                                <MenuItem as={RouterLink} to ='/tasks'>
                                    Tasks
                                </MenuItem> 
                                <MenuItem onClick={handleSignOut}>
                                    Sign Out
                                </MenuItem>                               
                            </MenuList>
                        </Menu>
                    ) : (
                        <Link as={RouterLink} to='/signin' 
                            bg={theme.buttonBgPositive}
                            color={theme.buttonText}
                            p={2}
                            borderRadius='md'
                            fontWeight='semibold'
                            _hover={{ textDecor: 'none', bg: 'teal.600' }}
                        >
                            Sign In
                        </Link>
                    )}
                </Box>
            </Flex>
        </Box>
    );
}