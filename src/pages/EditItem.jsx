import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { editItem, fetchItems } from '../features/items/itemsSlice';
import ItemForm from '../components/ItemForm';

const EditItem = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const item = useSelector((state) => 
    state.items.items.find((item) => item.id === id || item.id === Number(id))
  );
  const status = useSelector((state) => state.items.status);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchItems());
    }
  }, [status, dispatch]);

  const handleSubmit = async (formData) => {
    await dispatch(editItem({ id, ...formData })).unwrap();
    navigate('/items');
  };

  if (status === 'loading') return <div>Loading...</div>;
  
  if (!item) {
    return <div>Item not found!</div>;
  }

  return (
    <div>
      <h1>Edit Item</h1>
      <ItemForm initialData={item} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditItem;
