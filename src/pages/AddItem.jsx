import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createItem } from '../features/items/itemsSlice';
import ItemForm from '../components/ItemForm';

const AddItem = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    await dispatch(createItem(formData)).unwrap();
    navigate('/items');
  };

  return (
    <div>
      <h1>Add New Item</h1>
      <ItemForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddItem;
