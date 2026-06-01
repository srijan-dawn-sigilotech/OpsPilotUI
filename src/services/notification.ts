import { axiosClient } from "./axios";

const notificationApi = () => axiosClient().create({
  baseURL: `${axiosClient().defaults.baseURL}/notifications`
});

interface getUserNotificationType{
    isRead:boolean,
    cursor:number|null
}

export const getUserNotification = async (data:getUserNotificationType)=> {
    return await notificationApi().get('',{params:data})
}

export const readAllNotification = async () =>{
    return await notificationApi().patch('read-all')
}

export const readOneNotification = async (id:number) => {
    return await notificationApi().patch(`${id}/read`)
}

export const deleteAllNotification = async () => {
    return await notificationApi().delete('delete-all-read')
}

export const deleteOneNotification = async(id:number) =>{
    return await notificationApi().delete(`${id}`)
}

export const syncUserNotification = async () => {
    return await notificationApi().get('/sync')
}
