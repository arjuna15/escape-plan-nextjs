import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/lib/axios";
import { Glamping } from "@/types/api";
import { DateRange } from "react-day-picker";

// Keys for query caching
export const glampingKeys = {
    all: ['glampings'] as const,
    lists: () => [...glampingKeys.all, 'list'] as const,
    detail: (id: number) => [...glampingKeys.all, 'detail', id] as const,
    calendar: (id: number) => [...glampingKeys.all, 'calendar', id] as const,
};

// Fetcher functions
const fetchGlampings = async (): Promise<Glamping[]> => {
    const { data } = await apiClient.get('/api/glampings');
    return data.data; // Assuming Laravel Resource response structure
};

const fetchBlockedDates = async (id: number): Promise<Date[]> => {
    const { data } = await apiClient.get(`/api/glampings/${id}/blocked-dates`);
    // Convert string dates to Date objects
    return data.data.map((d: string) => new Date(d));
};

const blockDates = async ({ id, dates }: { id: number; dates: DateRange }) => {
    const { data } = await apiClient.post(`/api/glampings/${id}/block`, {
        from: dates.from,
        to: dates.to,
    });
    return data;
};

// Hooks
export const useGlampingList = () => {
    return useQuery({
        queryKey: glampingKeys.lists(),
        queryFn: fetchGlampings,
    });
};

export const useGlampingCalendar = (id: number) => {
    return useQuery({
        queryKey: glampingKeys.calendar(id),
        queryFn: () => fetchBlockedDates(id),
        enabled: !!id,
    });
};

export const useBlockDates = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: blockDates,
        onSuccess: (_data, variables) => {
            // Invalidate the specific calendar cache so the UI updates instantly
            queryClient.invalidateQueries({ queryKey: glampingKeys.calendar(variables.id) });
            
            // Optionally invalidate the list if availability affects the list
            // queryClient.invalidateQueries({ queryKey: glampingKeys.lists() });
        },
    });
};
