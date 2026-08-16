import { StarIcon } from "@/components/common/icons";
import type { FavoriteEntry } from "@/types/blogGen";
import { FavoriteCard } from "./FavoriteCard";
import styles from "./Favorites.module.css";

type Props = {
  favorites: FavoriteEntry[];
  onCopy: (text: string) => void;
  onRemove: (id: string) => void;
};

export function FavoritesView({ favorites, onCopy, onRemove }: Props) {
  return (
    <div>
      <h1 className={styles.header}>즐겨찾기</h1>
      <p className={styles.subheader}>마음에 든 카드를 모아 두었어요. 언제든 복사해서 쓰세요.</p>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <StarIcon size={40} />
          </div>
          <p>아직 즐겨찾기한 카드가 없어요.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {favorites.map((fav) => (
            <FavoriteCard key={fav.id} favorite={fav} onCopy={() => onCopy(fav.text)} onRemove={() => onRemove(fav.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
