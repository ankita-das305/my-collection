import { useParams, Link } from 'react-router-dom'
import { items } from '../data/items'

function ItemDetail() {
  const { id } = useParams()
  const item = items.find((i) => i.id === Number(id))

  if (!item) {
    return (
      <div>
        <h1>Recipe not found</h1>
        <Link to="/items" className="btn">Back to recipes</Link>
      </div>
    )
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <p>Category: {item.category}</p>
      <p>Time: {item.time} min</p>
      <p>Ingredients: {item.ingredients}</p>
      <Link to="/items" className="btn">Back to recipes</Link>
    </div>
  )
}

export default ItemDetail
