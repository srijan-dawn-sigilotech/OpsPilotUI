import { useMutation, useQueryClient } from '@tanstack/react-query';
import { readAllNotification,deleteAllNotification, deleteOneNotification, readOneNotification } from '../../services/notification';

// Hook to mark all notifications as read
export const useReadAllNotifications = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: readAllNotification,
    onSuccess: () => {
      
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useReadOneNotification = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn:(id:number) => readOneNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};


// Hook to delete all read notifications
export const useDeleteAllNotifications = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAllNotification,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};

export const useDeleteOneNotification = () =>{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn:(id:number)=>deleteOneNotification(id),
        onSuccess:() =>{
          queryClient.invalidateQueries({ queryKey: ['notifications'] });
        }
    })
}
