import { useState, useEffect } from "react";
import { db } from "../../Firebase/Firebase";
import { collection, addDoc } from "firebase/firestore";
import { useAuth } from "../../Contexts/useAuth";
import { useItems } from "../../Contexts/ItemContext";
import { useToast } from "../../Contexts/ToastContext";

const Sell = ({ setShowSell }) => {
  const { user } = useAuth();
  const { fetchItems } = useItems();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ title: '', category: '', price: '', desc: '' });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!user) return 'Please login first';
    const { title, category, price, desc } = formData;
    if (!title || title.trim().length < 3) return 'Title is required (min 3 characters)';
    if (!category || category.trim().length < 2) return 'Category is required';
    if (price === '' || isNaN(Number(price))) return 'Please enter a valid price';
    if (Number(price) <= 0) return 'Price must be greater than zero';
    if (!desc || desc.trim().length < 10) return 'Description must be at least 10 characters';
    if (!image) return 'Please select an image for your ad';
    // image type & size checks (optional)
    const allowed = ['image/png', 'image/jpeg', 'image/jpg'];
    if (image && !allowed.includes(image.type)) return 'Image must be PNG or JPEG';
    const maxSize = 2 * 1024 * 1024; // 2MB
    if (image && image.size > maxSize) return 'Image must be smaller than 2MB';
    return null;
  };

  useEffect(() => {
    // cleanup object URL when preview changes/unmount
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const handleImageChange = (e) => {
    setError('');
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setImage(null);
      setImagePreview(null);
      return;
    }

    const allowed = ['image/png', 'image/jpeg', 'image/jpg'];
    const maxSize = 2 * 1024 * 1024; // 2MB

    // set preview immediately
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
    setImage(file);

    if (!allowed.includes(file.type)) {
      const msg = 'Image must be PNG or JPEG';
      setError(msg);
      showToast(msg, { type: 'error' });
      return;
    }

    if (file.size > maxSize) {
      const msg = 'Selected image is too large (max 2MB). Storing large base64 images may fail.';
      setError('Image must be smaller than 2MB');
      showToast(msg, { type: 'error' });
      // keep image selected so user can choose to replace it, but validation will block submit
      return;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      showToast(validationError, { type: 'error' });
      return;
    }

    setLoading(true);

    const reader = new FileReader();
    reader.readAsDataURL(image);
    reader.onloadend = async () => {
      try {
        await addDoc(collection(db, "products"), {
          ...formData,
          imageURL: reader.result,
          userId: user.uid,
          userName: user.displayName,
          createdAt: new Date().toISOString()
        });
        await fetchItems();
        setShowSell(false);
        showToast('Ad posted successfully');
      } catch (err) {
        console.error(err);
        showToast('Failed to post ad', { type: 'error' });
      } finally {
        setLoading(false);
      }
    };
    reader.onerror = () => {
      setLoading(false);
      setError('Failed to read image file');
      showToast('Failed to read image file', { type: 'error' });
    };
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-60 p-4">
      <form onSubmit={handleSubmit} noValidate className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 uppercase">Post Your Ad</h2>
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm border border-red-200">
            {error}
          </div>
        )}
        <input value={formData.title} type="text" placeholder="Title" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, title: e.target.value})} />
        <input value={formData.category} type="text" placeholder="Category" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, category: e.target.value})} />
        <input value={formData.price} type="number" placeholder="Price" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, price: e.target.value})} />
        <textarea value={formData.desc} placeholder="Description" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, desc: e.target.value})} />
        {imagePreview && (
          <div className="mb-4">
            <img src={imagePreview} alt="preview" className="w-full h-48 object-contain rounded mb-2" />
            {image && (
              <p className="text-sm text-gray-500">Selected: {Math.round(image.size / 1024)} KB</p>
            )}
          </div>
        )}

        <input type="file" className="mb-4" onChange={handleImageChange} />
        
        <div className="flex justify-between items-center">
          <button type="button" onClick={() => setShowSell(false)} className="text-gray-500">Cancel</button>
          <button type="submit" disabled={loading} className="bg-olx-blue text-white px-6 py-2 font-bold rounded">
            {loading ? "Posting..." : "Post Now"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Sell;