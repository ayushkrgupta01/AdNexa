// service.js
import { useApiHelper } from '../../utils/helper/apiHelper';

export const EPinService = () => {
    const { post, loading } = useApiHelper();

    const getActivePinData = async (payload: any) => {
        try {
            return await post(`${import.meta.env.VITE_APP_API_URL}/ExecuteProcedure`, payload);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            throw error;
        }
    };

    return {
        getActivePinData,
        loading,
    };
};
