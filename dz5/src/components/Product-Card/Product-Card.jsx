import { Card } from 'antd'
import styles from './Product-Card.module.css'

export function ProductCard({ name, description, image, loading }) {
  return (
    <Card
      hoverable
      loading={loading}
      variant="borderless"
      className={styles.card}
      cover={
        <div className={styles.cover}>
          <img
            draggable={false}
            alt={name}
            src={image}
          />
        </div>
      }
    >
      <Card.Meta title={name} description={description} />
    </Card>
  )
}