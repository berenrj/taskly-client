import {
    Button,
    AlertDialog,
    AlertDialogBody,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogContent,
    AlertDialogOverlay
} from '@chakra-ui/react';

export default function DeleteConfirmation({ alertTitle, handleClick, isOpen, onClose }) {
  return (
    <AlertDialog isOpen={isOpen} onClose={onClose}>
        <AlertDialogOverlay>
            <AlertDialogContent>
                <AlertDialogHeader fontSize='lg' fontWeight='bold'>
                    {alertTitle}
                </AlertDialogHeader>
                <AlertDialogBody>
                    Are you sure you want to delete 
                    {alertTitle === 'Delete Account' 
                    ? " your account? You can't undo this action." 
                    : ' this task?'}
                </AlertDialogBody>
                <AlertDialogFooter>
                    <Button colorScheme='red' onClick={handleClick} ml={3}>Delete</Button>
                    <Button onClick={onClose}>Cancel</Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialogOverlay>
    </AlertDialog>
  );
}
