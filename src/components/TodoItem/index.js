// Write your code here
// src/components/TodoItem/index.js
import './index.css'

const TodoItem = props => {
  const {todoDetails, deleteTodo} = props
  const {id, title} = todoDetails

  const onClickDelete = () => {
    deleteTodo(id)
  }

  return (
    <li className="ti-item">
      <p className="ti-title">{title}</p>
      <button type="button" className="ti-delete-btn" onClick={onClickDelete}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
