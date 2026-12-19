import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../util';
import {
  Badge,
  Box,
  Flex,
  Heading,
  Stack,
  Text,
  Link,
  Card,
  CardBody
} from '@chakra-ui/react';
import { toast } from 'react-hot-toast';
import { theme } from '../theme.js';
import SingleTaskSkeleton from '../_skeletons/SingleTaskSkeleton';
import { BsChevronLeft } from 'react-icons/bs';
import { useDisclosure } from '@chakra-ui/react';
import DeleteConfirmation from '../components/DeleteConfirmation';

export default function SingleTask() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [task, setTask] = useState();
  const { taskId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        credentials: 'include'
      });
      const data = await res.json();
      setTask(data);
    };
    fetchTask(); 
  }, []);

  const handleDeleteTask = async () => {
    const res = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
      method: 'DELETE',
      credentials: 'include'
    });
    const data = await res.json();
    if (res.status === 200) {
      toast.success(data.message);
      navigate('/tasks');
    } else {
      toast.error(data.message);
    }
  };

  if (!task) {
    return <SingleTaskSkeleton />;
  }

  return (
    <Box p='3' maxW='lg' mx='auto'>
      <Text
        textAlign='center'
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
          to={`/tasks`}
          _hover={{ textDecor: 'none' }}
          display='flex'
          alignItems='center'
        >
          <BsChevronLeft /> All Tasks
        </Link>
      </Text>
      <Heading fontSize='3xl' fontWeight='semibold' textAlign='center' my='7'>
        {task.name}
      </Heading>
      <Box bg={theme.contentBg} p={2} borderRadius='md'>
        <Stack direction='row'>
          <Badge
            fontSize='md'
            colorScheme={task.status === 'open' ? 'orange' : 'green'}
          >
            {task.status}
          </Badge>
          {task.due && <Text>{new Date(task.due).toLocaleDateString()}</Text>}
        </Stack>
        <Card mt='4' border='1px solid' borderColor='gray.200' bg='gray.50'>
          <CardBody>
            <Text>{task.description}</Text>
          </CardBody>
        </Card>
        <Flex justify='space-between' mt='5'>
          <Text as='span' cursor='pointer' onClick={onOpen}
            bg={theme.buttonBgNegative}
            color={theme.buttonText}
            p={1}
            px='6px'
            borderRadius='md'
            fontWeight='semibold'
            _hover={{ bg: 'red.500' }}          
          >
            Delete Task
          </Text>
          <Text
            textAlign='center'
            as='button'
            bg={theme.buttonBgNeutral}
            color={theme.buttonText} 
            p={1}
            px='6px'
            borderRadius='md'
            fontWeight='semibold'
            _hover={{ bg: 'blue.500' }}                                    
          >
            <Link
              as={RouterLink}
              to={`/update-task/${task._id}`}
              _hover={{ textDecor: 'none' }}
            >
              Edit Task
            </Link>
          </Text>
        </Flex>
      </Box>
      <DeleteConfirmation 
        alertTitle='Delete Task'
        handleClick={handleDeleteTask}
        isOpen={isOpen}
        onClose={onClose}
      />
    </Box>
  );
}
