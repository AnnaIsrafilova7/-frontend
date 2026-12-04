import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/app/hooks";
import {
  useAddFavoriteMutation,
  useGetFavoritesQuery,
  useRemoveFavoriteMutation,
} from "@/api/favoritesApi";

export function useFavorites() {
  const user = useAppSelector((s) => s.auth.user);
  const navigate = useNavigate();
  const { data = [] } = useGetFavoritesQuery(undefined, { skip: !user });
  const [add] = useAddFavoriteMutation();
  const [remove] = useRemoveFavoriteMutation();

  const isLiked = (id: string) => data.some((d) => d.id === id);

  const toggle = async (id: string) => {
    if (!user) {
      navigate("/login");
      return;
    }
    try {
      if (isLiked(id)) await remove(id).unwrap();
      else await add(id).unwrap();
    } catch {
      /* xəta olsa ürək dəyişmir */
    }
  };

  return { isLiked, toggle };
}
