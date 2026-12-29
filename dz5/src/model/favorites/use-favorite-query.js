import { useQuery } from "@tanstack/react-query";
import { favoritesService } from "../../service/favorites-service";

export function useFavoriteQuery() {
    const { data, isLoading } = useQuery ({
        queryKey: [favoritesService.baseKey],
        queryFn: favoritesService.getAll
    })

    return {
        favorites: data?.data?.products ?? [],
        isLoading
    }
}