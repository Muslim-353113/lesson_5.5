import { Card } from 'antd'
import { HeartFilled, HeartOutlined } from '@ant-design/icons'
import styles from './Product-Card.module.css'

export function ProductCard({
  _id,
  name,
  description,
  image,
  loading,
  isFavorite,
  onToggleFavorite,
}) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation()
    onToggleFavorite?.(_id, isFavorite)
  }

  return (
    <Card
      hoverable
      loading={loading}
      variant="borderless"
      className={styles.card}
      cover={
        <div className={styles.cover}>
          <img draggable={false} alt={name} src={image} />

          <button
            type="button"
            className={`${styles.favoriteBtn} ${isFavorite ? styles.favoriteActive : ''}`}
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            title={isFavorite ? 'Убрать из избранного' : 'В избранное'}
          >
            {isFavorite ? <HeartFilled /> : <HeartOutlined />}
          </button>
        </div>
      }
    >
      <Card.Meta title={name} description={description} />
    </Card>
  )
}