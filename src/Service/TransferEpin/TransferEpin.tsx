import { useApiHelper } from '../../utils/helper/apiHelper';

export const useTransferEpin = () => {
    const { post, loading } = useApiHelper();

    const getPinDetails = async (payload: any) => {
        try {
            return await post(`${import.meta.env.VITE_APP_API_URL}/ExecuteProcedure`, payload);
        } catch (error) {
            console.error('Error fetching pin details:', error);
            throw error;
        }
    };

    const transferPin = async (payload: any) => {
        try {
            return await post(`${import.meta.env.VITE_APP_API_URL}/ExecuteProcedure`, payload);
        } catch (error) {
            console.error('Error transferring pin:', error);
            throw error;
        }
    };
    
    return {
        getPinDetails,
        transferPin,
        loading
    };
};