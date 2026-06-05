import { useState } from "react";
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
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please login first!");
    setLoading(true);

    const reader = new FileReader();
    if (image) {
      reader.readAsDataURL(image);
      reader.onloadend = async () => {
        try {
          await addDoc(collection(db, "products"), {
            ...formData,
            imageURL: reader.result, // Saving base64 image string
            userId: user.uid,
            userName: user.displayName,
            createdAt: new Date().toISOString()
          });
          await fetchItems(); // Refresh Home page list
          setShowSell(false);
          showToast('Ad posted successfully');
        } catch (err) { console.error(err); showToast('Failed to post ad', { type: 'error' }); }
        setLoading(false);
      };
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-60 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 uppercase">Post Your Ad</h2>
        <input required type="text" placeholder="Title" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, title: e.target.value})} />
        <input required type="text" placeholder="Category" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, category: e.target.value})} />
        <input required type="number" placeholder="Price" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, price: e.target.value})} />
        <textarea required placeholder="Description" className="w-full border p-2 mb-3" onChange={(e) => setFormData({...formData, desc: e.target.value})} />
        <input required type="file" className="mb-4" onChange={(e) => setImage(e.target.files[0])} />
        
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